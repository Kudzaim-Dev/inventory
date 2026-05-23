import { v4 as uuidv4 } from 'uuid';
import { getRows, addRow, updateRow, deleteRow } from '../config/googleSheets.js';
import { hashPassword, comparePasswords } from '../utils/auth.js';
import { User, JWTPayload } from '../types/index.js';
import { logger } from '../utils/logger.js';

const SHEET_NAME = 'Users';

function getFieldValue(row: any, candidates: string[]): string | undefined {
  for (const key of Object.keys(row)) {
    if (!key) continue;
    const normalizedKey = key.trim().toLowerCase();
    if (candidates.some((candidate) => candidate.toLowerCase() === normalizedKey)) {
      const value = row[key];
      return value !== undefined && value !== null ? String(value).trim() : undefined;
    }
  }

  return undefined;
}

function normalizeUserRow(row: any): any {
  return {
    id: getFieldValue(row, ['User ID', 'id', 'user id']),
    fullName: getFieldValue(row, ['Full Name', 'name', 'full name']),
    email: getFieldValue(row, ['Email', 'email', 'e-mail']),
    passwordHash: getFieldValue(row, ['Password Hash', 'password hash', 'Password', 'password']),
    role: getFieldValue(row, ['Role', 'role']),
    lastLogin: getFieldValue(row, ['Last Login', 'last login']),
    createdAt: getFieldValue(row, ['Created At', 'created at', 'createdAt']),
  };
}

export async function findUserByEmail(email: string): Promise<User | null> {
  try {
    const rows = await getRows(SHEET_NAME);
    const rowIndex = rows.findIndex((row) => {
      const rowEmail = getFieldValue(row, ['Email', 'email', 'e-mail']);
      return !!rowEmail && rowEmail.toLowerCase() === email.toLowerCase();
    });

    if (rowIndex === -1) {
      return null;
    }

    const row = rows[rowIndex];
    const user = formatUser(row);

    if (!user.id) {
      const newId = uuidv4();
      await updateRow(SHEET_NAME, rowIndex, { 'User ID': newId });
      return { ...user, id: newId };
    }

    return user;
  } catch (error) {
    logger.error('Error finding user by email:', error);
    throw error;
  }
}

export async function findUserById(id: string): Promise<User | null> {
  try {
    const rows = await getRows(SHEET_NAME);
    const user = rows.find((row) => row['User ID'] === id);
    return user ? formatUser(user) : null;
  } catch (error) {
    logger.error('Error finding user by id:', error);
    throw error;
  }
}

export async function createUser(userData: Omit<User, 'id'>): Promise<User> {
  try {
    const id = uuidv4();
    const passwordHash = await hashPassword(userData.passwordHash);

    const newUser = {
      'User ID': id,
      'Full Name': userData.fullName,
      'Email': userData.email,
      'Password Hash': passwordHash,
      'Role': userData.role,
      'Created At': new Date().toISOString(),
      'Last Login': new Date().toISOString(),
    };

    await addRow(SHEET_NAME, newUser);
    return formatUser(newUser);
  } catch (error) {
    logger.error('Error creating user:', error);
    throw error;
  }
}

export async function validateUserCredentials(email: string, password: string): Promise<JWTPayload | null> {
  try {
    const user = await findUserByEmail(email);
    if (!user) return null;

    const storedPassword = user.passwordHash?.trim() || '';
    let isValid = false;

    if (storedPassword.startsWith('$2')) {
      isValid = await comparePasswords(password, storedPassword);
    } else {
      isValid = password === storedPassword;
    }

    if (!isValid) return null;

    return {
      id: user.id,
      email: user.email,
      role: user.role,
    };
  } catch (error) {
    logger.error('Error validating credentials:', error);
    throw error;
  }
}

export async function getAllUsers(): Promise<User[]> {
  try {
    const rows = await getRows(SHEET_NAME);
    return rows.map(formatUser);
  } catch (error) {
    logger.error('Error getting all users:', error);
    throw error;
  }
}

export async function updateUser(id: string, updates: Partial<User>): Promise<User> {
  try {
    const rows = await getRows(SHEET_NAME);
    const index = rows.findIndex((row) => row['User ID'] === id);

    if (index === -1) {
      throw new Error('User not found');
    }

    const updatedRow = {
      ...rows[index],
      ...(updates.fullName && { 'Full Name': updates.fullName }),
      ...(updates.email && { 'Email': updates.email }),
      ...(updates.role && { 'Role': updates.role }),
    };

    await updateRow(SHEET_NAME, index, updatedRow);
    return formatUser(updatedRow);
  } catch (error) {
    logger.error('Error updating user:', error);
    throw error;
  }
}

export async function deleteUser(id: string): Promise<void> {
  try {
    const rows = await getRows(SHEET_NAME);
    const index = rows.findIndex((row) => row['User ID'] === id);

    if (index === -1) {
      throw new Error('User not found');
    }

    await deleteRow(SHEET_NAME, index);
  } catch (error) {
    logger.error('Error deleting user:', error);
    throw error;
  }
}

export async function updateLastLogin(id: string, email?: string): Promise<void> {
  try {
    const rows = await getRows(SHEET_NAME);
    const index = rows.findIndex((row) => {
      const rowId = row['User ID'];
      if (rowId && String(rowId).trim()) {
        return rowId === id;
      }

      if (email) {
        const rowEmail = getFieldValue(row, ['Email', 'email', 'e-mail']);
        return !!rowEmail && rowEmail.toLowerCase() === email.toLowerCase();
      }

      return false;
    });

    if (index === -1) {
      throw new Error('User not found');
    }

    await updateRow(SHEET_NAME, index, {
      'Last Login': new Date().toISOString(),
    });
  } catch (error) {
    logger.error('Error updating last login:', error);
    throw error;
  }
}

function formatUser(row: any): User {
  const normalized = normalizeUserRow(row);

  return {
    id: normalized.id || '',
    fullName: normalized.fullName || '',
    email: normalized.email || '',
    passwordHash: normalized.passwordHash || '',
    role: (normalized.role || 'staff') as 'admin' | 'manager' | 'staff',
    lastLogin: normalized.lastLogin,
    createdAt: normalized.createdAt,
  };
}
