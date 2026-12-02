import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

export const config = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  rootDir: ROOT_DIR,
  distDir: path.join(ROOT_DIR, 'dist'),
  publicDir: path.join(ROOT_DIR, 'public'),
  resumePath: path.join(ROOT_DIR, 'public', 'resume', 'Indhusree_M_Resume.pdf'),
  messagesStoragePath: path.join(ROOT_DIR, 'server', 'storage', 'messages.json'),
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    receiverEmail: process.env.CONTACT_RECEIVER_EMAIL || 'indhusreem2006@gmail.com',
  },
};
