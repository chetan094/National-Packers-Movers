import crypto from 'crypto';
import { cookies } from 'next/headers';
import { query, isDbConfigured } from './db.js';

// Cryptographically secure session secret from env, or in-memory dynamic secret (never fallback to login password)
const DYNAMIC_SECRET = globalThis.__NPM_SESSION_SECRET || (globalThis.__NPM_SESSION_SECRET = crypto.randomBytes(32).toString('hex'));
const SECRET = process.env.SESSION_SECRET || process.env.JWT_SECRET || DYNAMIC_SECRET;

if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET && !process.env.JWT_SECRET && !globalThis.__NPM_WARNED_SESSION_SECRET) {
  globalThis.__NPM_WARNED_SESSION_SECRET = true;
  console.warn('[AUTH SECURITY WARNING] SESSION_SECRET is not set; using ephemeral per-process secret.');
}

const ALLOWED_ROLES = new Set(['admin', 'staff']);
const ALLOWED_PERMISSION_KEYS = new Set(['blogs', 'tracking', 'leads', 'analytics', 'seo', 'gallery', 'reviews', 'testimonials']);
const ALLOWED_USER_UPDATE_FIELDS = new Set(['username', 'password', 'role', 'permissions', 'full_name']);

export function sanitizePermissions(permissions) {
  const clean = {};
  if (!permissions || typeof permissions !== 'object' || Array.isArray(permissions)) {
    return clean;
  }
  for (const key of ALLOWED_PERMISSION_KEYS) {
    if (key in permissions) {
      clean[key] = Boolean(permissions[key]);
    }
  }
  return clean;
}

// Constant-time string comparison to prevent timing side-channel attacks
export function safeCompare(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

// Hashing algorithm: PBKDF2 with SHA-512 and 210,000 iterations (OWASP security benchmark)
export function hashPassword(password, salt, iterations = 210000) {
  return crypto.pbkdf2Sync(password, salt, iterations, 64, 'sha512').toString('hex');
}

// Verifies password hash trying OWASP 210,000 iterations first, with fallback to 1,000 iterations for legacy hashes
export function verifyPasswordHash(password, salt, storedHash) {
  if (!password || !salt || !storedHash) return false;
  const hashNew = hashPassword(password, salt, 210000);
  if (safeCompare(hashNew, storedHash)) return true;
  // Legacy 1000 iteration fallback
  const hashLegacy = hashPassword(password, salt, 1000);
  return safeCompare(hashLegacy, storedHash);
}

export function generateSalt() {
  return crypto.randomBytes(16).toString('hex');
}

// Generate signed session cookie with 24h internal expiration to prevent tampering and replay attacks
export function signSession(data) {
  const payload = {
    ...data,
    exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24) // 24-hour expiration
  };
  const serialized = JSON.stringify(payload);
  const hmac = crypto.createHmac('sha256', SECRET).update(serialized).digest('hex');
  return `${serialized}.${hmac}`;
}

// Verify signed session cookie and check expiration
export function verifySessionToken(token) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [serialized, signature] = parts;
  const hmac = crypto.createHmac('sha256', SECRET).update(serialized).digest('hex');
  if (!safeCompare(hmac, signature)) return null; // Signature verification failed
  try {
    const session = JSON.parse(serialized);
    if (session.exp && session.exp < Math.floor(Date.now() / 1000)) {
      return null; // Session expired
    }
    return session;
  } catch {
    return null;
  }
}

// Resolves active user session against DB (so deleted/demoted sub-users lose access immediately)
export async function getActiveSession() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('npm_admin_session')?.value;
    if (!token) return null;

    const session = verifySessionToken(token);
    if (!session) return null;

    // Master env-based admin (logged in via ADMIN_PASSWORD env fallback without DB row id)
    if (!session.id && session.username === 'admin' && session.role === 'admin') {
      return session;
    }

    if (session.id) {
      const rows = await query(
        'SELECT `id`, `username`, `role`, `permissions`, `full_name` FROM `admin_users` WHERE `id` = ? LIMIT 1',
        [session.id]
      );
      if (!rows || rows.length === 0) return null;

      const dbUser = rows[0];
      let perms = dbUser.permissions;
      if (typeof perms === 'string') {
        try { perms = JSON.parse(perms); } catch { perms = {}; }
      }

      return {
        ...session,
        id: dbUser.id,
        username: dbUser.username,
        role: dbUser.role,
        permissions: perms && typeof perms === 'object' ? perms : {},
        full_name: dbUser.full_name,
      };
    }

    return null;
  } catch (error) {
    console.error('getActiveSession error:', error);
    return null;
  }
}

// Resolves current user session and checks if they have permission to access a specific panel
export async function checkPermission(permissionName) {
  try {
    const session = await getActiveSession();
    if (!session) return null;

    // Master admins have access to all tabs
    if (session.role === 'admin') return session;

    // Check specific tab permission (treat 'reviews' and legacy 'testimonials' equivalently)
    if (permissionName === 'reviews' || permissionName === 'testimonials') {
      if (session.permissions?.reviews === true || session.permissions?.testimonials === true) {
        return session;
      }
      return null;
    }

    if (session.permissions && session.permissions[permissionName] === true) {
      return session;
    }

    return null;
  } catch (error) {
    console.error('checkPermission error:', error);
    return null;
  }
}

// Database helper queries (Sovereign Hostinger MySQL)

export async function getAdminUser(username) {
  if (!username) return null;
  try {
    const rows = await query('SELECT * FROM `admin_users` WHERE `username` = ? LIMIT 1', [username.trim()]);
    if (rows && rows.length > 0) {
      const u = rows[0];
      if (typeof u.permissions === 'string') {
        try { u.permissions = JSON.parse(u.permissions); } catch {}
      }
      return u;
    }
    return null;
  } catch (err) {
    console.error('getAdminUser error:', err);
    return null;
  }
}

export async function getAllAdminUsers() {
  try {
    const rows = await query('SELECT * FROM `admin_users` ORDER BY `username` ASC');
    if (!rows || rows.length === 0) return [];
    return rows.map(u => {
      if (typeof u.permissions === 'string') {
        try { u.permissions = JSON.parse(u.permissions); } catch {}
      }
      return u;
    });
  } catch (err) {
    console.error('getAllAdminUsers error:', err);
    return [];
  }
}

export async function createAdminUser(username, password, role = 'staff', permissions = {}, fullName = '') {
  if (!username || !password) return false;
  const safeRole = ALLOWED_ROLES.has(role) ? role : 'staff';
  const safePermissions = sanitizePermissions(permissions);
  const salt = generateSalt();
  const passwordHash = hashPassword(password, salt);
  try {
    const id = crypto.randomUUID();
    await query(
      `INSERT INTO \`admin_users\` (\`id\`, \`username\`, \`password_hash\`, \`salt\`, \`role\`, \`permissions\`, \`full_name\`, \`raw_password\`, \`created_at\`)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [id, String(username).trim(), passwordHash, salt, safeRole, JSON.stringify(safePermissions), String(fullName || '').trim() || null, null]
    );
    return true;
  } catch (err) {
    console.error('createAdminUser error:', err);
    return false;
  }
}

export async function updateAdminUser(id, updates) {
  if (!id || !updates || typeof updates !== 'object' || Object.keys(updates).length === 0) return false;
  try {
    const fields = [];
    const values = [];
    for (const [k, v] of Object.entries(updates)) {
      if (!ALLOWED_USER_UPDATE_FIELDS.has(k) || v === undefined) continue;

      if (k === 'password') {
        if (typeof v !== 'string' || !v) continue;
        const salt = generateSalt();
        const hash = hashPassword(v, salt);
        fields.push('`password_hash` = ?', '`salt` = ?');
        values.push(hash, salt);
      } else if (k === 'permissions' && typeof v === 'object') {
        fields.push('`permissions` = ?');
        values.push(JSON.stringify(sanitizePermissions(v)));
      } else if (k === 'role') {
        if (!ALLOWED_ROLES.has(v)) continue;
        fields.push('`role` = ?');
        values.push(v);
      } else if (k === 'username' || k === 'full_name') {
        fields.push(`\`${k}\` = ?`);
        values.push(v === null ? null : String(v).trim());
      }
    }
    if (fields.length > 0) {
      values.push(id);
      await query(`UPDATE \`admin_users\` SET ${fields.join(', ')} WHERE \`id\` = ?`, values);
      return true;
    }
    return false;
  } catch (err) {
    console.error('updateAdminUser error:', err);
    return false;
  }
}

export async function deleteAdminUser(id) {
  if (!id) return false;
  try {
    await query('DELETE FROM \`admin_users\` WHERE \`id\` = ?', [id]);
    return true;
  } catch (err) {
    console.error('deleteAdminUser error:', err);
    return false;
  }
}
