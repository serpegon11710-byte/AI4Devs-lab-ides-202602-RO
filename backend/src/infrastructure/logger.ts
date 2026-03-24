import fs from 'fs/promises';
import path from 'path';

const LOG_DIR = path.join(process.cwd(), 'logs');
const LOG_FILE = path.join(LOG_DIR, 'app.log');

async function ensureLogDir(): Promise<void> {
  await fs.mkdir(LOG_DIR, { recursive: true });
}

type LogLevel = 'INFO' | 'WARN' | 'ERROR';

function writeLine(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
  const entry: Record<string, unknown> = {
    ts: new Date().toISOString(),
    level,
    message,
    ...(meta && Object.keys(meta).length > 0 ? { meta } : {}),
  };
  const line = `${JSON.stringify(entry)}\n`;

  void ensureLogDir()
    .then(() => fs.appendFile(LOG_FILE, line))
    .catch((writeError) => {
      // eslint-disable-next-line no-console
      console.error('Failed to write log file', writeError);
    });

  if (level === 'ERROR') {
    // eslint-disable-next-line no-console
    console.error(`[${level}] ${message}`, meta ?? '');
  } else if (level === 'WARN') {
    // eslint-disable-next-line no-console
    console.warn(`[${level}] ${message}`, meta ?? '');
  } else {
    // eslint-disable-next-line no-console
    console.log(`[${level}] ${message}`, meta ?? '');
  }
}

export const logger = {
  info(message: string, meta?: Record<string, unknown>): void {
    writeLine('INFO', message, meta);
  },

  warn(message: string, meta?: Record<string, unknown>): void {
    writeLine('WARN', message, meta);
  },

  error(message: string, meta?: Record<string, unknown>): void {
    writeLine('ERROR', message, meta);
  },
};
