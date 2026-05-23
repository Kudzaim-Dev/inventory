import { Request, Response } from 'express';
import { generateToken, hashPassword } from '../utils/auth.js';
import { findUserByEmail, createUser, validateUserCredentials, updateLastLogin } from '../services/userService.js';
import { logger } from '../utils/logger.js';

export async function register(req: Request, res: Response): Promise<void> {
  try {
    const { fullName, email, password, role = 'staff' } = req.body;

    if (!fullName || !email || !password) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      res.status(400).json({ error: 'Email already registered' });
      return;
    }

    const user = await createUser({
      fullName,
      email,
      passwordHash: password,
      role: role as 'admin' | 'manager' | 'staff',
    });

    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    logger.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password required' });
      return;
    }

    const payload = await validateUserCredentials(email, password);
    if (!payload) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    // Update last login
    await updateLastLogin(payload.id, email);

    const token = generateToken(payload);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: payload.id,
        email: payload.email,
        role: payload.role,
      },
    });
  } catch (error) {
    logger.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
}

export function logout(req: Request, res: Response): void {
  res.json({ message: 'Logout successful' });
}
