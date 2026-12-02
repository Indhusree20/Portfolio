import fs from 'node:fs/promises';
import path from 'node:path';
import { Router } from 'express';
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  CODING_PROFILES,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  PROJECTS_DATA,
  RESUME_PATH,
  SKILL_CATEGORIES,
} from '../../src/data/portfolioData.js';
import { config } from '../config.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';
import {
  saveContactMessage,
  sendEmailNotification,
  validateContactPayload,
} from '../services/contactService.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'indhusree-portfolio-api',
    timestamp: new Date().toISOString(),
  });
});

router.get('/portfolio', (_req, res) => {
  res.json({
    personalInfo: PERSONAL_INFO,
    education: EDUCATION_DATA,
    skills: SKILL_CATEGORIES,
    projects: PROJECTS_DATA,
    experience: EXPERIENCE_DATA,
    achievements: ACHIEVEMENTS_DATA,
    certifications: CERTIFICATIONS_DATA,
    codingProfiles: CODING_PROFILES,
  });
});

router.get('/projects', (_req, res) => {
  res.json({ projects: PROJECTS_DATA });
});

router.get('/resume/status', async (_req, res) => {
  const candidates = [
    config.resumePath,
    path.join(config.distDir, 'resume', 'Indhusree_M_Resume.pdf'),
  ];

  for (const filePath of candidates) {
    try {
      await fs.access(filePath);
      return res.json({ available: true, downloadUrl: RESUME_PATH });
    } catch {
      // Check next candidate path
    }
  }

  return res.json({ available: false, downloadUrl: null });
});

router.post('/contact', contactRateLimiter, async (req, res) => {
  const { valid, errors, sanitized } = validateContactPayload(req.body);
  if (!valid) {
    return res.status(400).json({
      success: false,
      error: 'Please review the highlighted fields before submitting.',
      errors,
    });
  }

  try {
    const savedRecord = await saveContactMessage(sanitized);
    let emailResult = { sent: false, reason: 'smtp_not_configured' };

    try {
      emailResult = await sendEmailNotification(savedRecord);
    } catch (mailError) {
      console.error('SMTP email notification failed:', mailError.message);
      emailResult = { sent: false, reason: 'smtp_delivery_failed' };
    }

    return res.status(201).json({
      success: true,
      id: savedRecord.id,
      receivedAt: savedRecord.receivedAt,
      emailSent: emailResult.sent,
      message: emailResult.sent
        ? 'Thank you! Your message has been sent and recorded.'
        : 'Thank you! Your inquiry has been validated and saved on the server.',
    });
  } catch (err) {
    console.error('Failed to process contact submission:', err);
    return res.status(500).json({
      success: false,
      error: 'Unable to process your message right now. Please try again or email directly.',
    });
  }
});

export default router;
