import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { validate } from '../middleware/validate.js';
import { auth } from '../middleware/auth.js';
import { registerSchema, loginSchema } from '../validators/auth.js';

const authRoutes = Router();
const SALT_ROUNDS = 10;

const DUMMY_HASH = await bcrypt.hash('dummy-password', SALT_ROUNDS);

const signToken = (userId) =>
  jwt.sign({ sub: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  });

authRoutes.post('/register', validate(registerSchema), async (req, res) => {
  const { email, nickname, password } = req.body;

  try {
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ email, nickname, passwordHash });
    return res.status(201).json({ token: signToken(user.id), user });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Email or nickname already in use' });
    }
    throw err; 
  }
});

authRoutes.post('/login', validate(loginSchema), async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });
  const ok = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH);

  if (!user || !ok) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  return res.json({ token: signToken(user.id), user });
});


authRoutes.get('/me', auth, async (req, res) => {
  const user = await User.findByPk(req.user.id);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });
  res.json({ user });
});

export default authRoutes;