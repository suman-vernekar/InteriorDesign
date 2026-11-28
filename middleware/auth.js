import jwt from 'jsonwebtoken';

function getSecret() {
  return process.env.JWT_SECRET || 'heritage_interior_gardening_dev_secret_change_in_prod';
}

export function signToken(user) {
  return jwt.sign(
    { id: user._id.toString(), email: user.email, firstName: user.firstName, lastName: user.lastName },
    getSecret(),
    { expiresIn: '7d' }
  );
}

/**
 * Attaches req.user when a valid Bearer token is present, without blocking anonymous requests.
 */
export function optionalAuth(req, _res, next) {
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) {
    const token = header.slice(7);
    try {
      req.user = jwt.verify(token, getSecret());
    } catch {
      req.user = null;
    }
  }
  next();
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  const token = header.slice(7);
  try {
    req.user = jwt.verify(token, getSecret());
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}
