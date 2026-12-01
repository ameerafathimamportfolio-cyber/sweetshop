import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import { ALL_PRODUCTS, CELEBRATION_PRODUCTS, TRADITIONS_PRODUCTS } from '../shared/products.js';

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

interface User {
  name: string;
  email: string;
  salt: string;
  hash: string;
}

const app = express();
const enquiries: Enquiry[] = [];
const users: User[] = [];

app.use(express.json({ limit: '32kb' }));
app.use((error: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (error instanceof SyntaxError && 'body' in error) {
    res.status(400).json({ message: 'Invalid JSON payload.' });
    return;
  }

  next(error);
});

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.get('/api/products', (req: Request, res: Response) => {
  const query = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
  const collection = typeof req.query.collection === 'string' ? req.query.collection : 'all';
  const source =
    collection === 'celebration'
      ? CELEBRATION_PRODUCTS
      : collection === 'traditions'
        ? TRADITIONS_PRODUCTS
        : ALL_PRODUCTS;

  res.json(source.filter((product) => product.name.toLowerCase().includes(query)));
});

app.post('/api/enquiries', (req: Request, res: Response) => {
  const name = text(req.body?.name);
  const email = text(req.body?.email);
  const phone = text(req.body?.phone);
  const message = text(req.body?.message);

  if (!name || !isEmail(email) || !phone || !message) {
    res.status(400).json({ message: 'Please enter your name, a valid email, phone, and message.' });
    return;
  }

  enquiries.push({
    id: randomUUID(),
    name,
    email,
    phone,
    message,
    createdAt: new Date().toISOString(),
  });

  res.status(201).json({ message: 'Thank you! Your enquiry has been received. Our team will contact you shortly.' });
});

app.post('/api/auth/register', (req: Request, res: Response) => {
  const name = text(req.body?.name);
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!name || !isEmail(email) || password.length < 6) {
    res.status(400).json({ message: 'Enter a valid name, email, and a password of at least 6 characters.' });
    return;
  }

  if (users.some((user) => user.email === email)) {
    res.status(409).json({ message: 'An account with this email already exists.' });
    return;
  }

  const salt = randomBytes(16).toString('hex');
  users.push({
    name,
    email,
    salt,
    hash: scryptSync(password, salt, 64).toString('hex'),
  });

  res.status(201).json({ message: 'Account created successfully!' });
});

app.post('/api/auth/login', (req: Request, res: Response) => {
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const user = users.find((candidate) => candidate.email === email);

  if (!user) {
    res.status(401).json({ message: 'Invalid email or password.' });
    return;
  }

  const suppliedHash = scryptSync(password, user.salt, 64);
  const storedHash = Buffer.from(user.hash, 'hex');

  if (suppliedHash.length !== storedHash.length || !timingSafeEqual(suppliedHash, storedHash)) {
    res.status(401).json({ message: 'Invalid email or password.' });
    return;
  }

  res.json({ message: 'Signed in successfully. Welcome back to Bombay Sweets India!' });
});

const distDir = path.resolve(process.cwd(), 'dist');

app.use(express.static(distDir));
app.use((req: Request, res: Response, next: (error?: unknown) => void) => {
  if (req.method !== 'GET' || req.path.startsWith('/api')) {
    next();
    return;
  }

  res.sendFile(path.join(distDir, 'index.html'), (error) => {
    if (error) next();
  });
});

const port = Number(process.env.PORT ?? 4000);

app.listen(port, () => {
  console.log(`Bombay Sweets India server listening on http://localhost:${port}`);
});
