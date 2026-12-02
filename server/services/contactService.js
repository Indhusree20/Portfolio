import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import nodemailer from 'nodemailer';
import { config } from '../config.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(body = {}) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Name must be between 2 and 100 characters.';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 150) {
    errors.email = 'Please provide a valid email address.';
  }
  if (subject.length < 3 || subject.length > 150) {
    errors.subject = 'Subject must be between 3 and 150 characters.';
  }
  if (message.length < 10 || message.length > 3000) {
    errors.message = 'Message must be between 10 and 3000 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, subject, message },
  };
}

export async function saveContactMessage(payload) {
  const storageFile = config.messagesStoragePath;
  await fs.mkdir(path.dirname(storageFile), { recursive: true });

  let existing = [];
  try {
    const raw = await fs.readFile(storageFile, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch (err) {
    if (err.code !== 'ENOENT') {
      throw err;
    }
  }

  const record = {
    id: crypto.randomUUID(),
    ...payload,
    receivedAt: new Date().toISOString(),
  };

  existing.push(record);
  await fs.writeFile(storageFile, JSON.stringify(existing, null, 2), 'utf8');
  return record;
}

export async function sendEmailNotification(record) {
  const { host, port, secure, user, pass, receiverEmail } = config.smtp;
  if (!host || !user || !pass) {
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${user}>`,
    to: receiverEmail,
    replyTo: record.email,
    subject: `[Portfolio] ${record.subject}`,
    text: `Name: ${record.name}\nEmail: ${record.email}\nReceived: ${record.receivedAt}\n\n${record.message}`,
  });

  return { sent: true };
}
