import crypto from 'node:crypto';

const password = process.argv[2];
if (!password) {
  console.error('Usage: node scripts/hash-password.mjs "<StrongPassword>"');
  process.exit(1);
}

const salt = crypto.randomBytes(16).toString('hex');
const iterations = 100000;
const hash = crypto
  .pbkdf2Sync(password, Buffer.from(salt, 'hex'), iterations, 32, 'sha256')
  .toString('hex');

console.log(`pbkdf2:${iterations}:${salt}:${hash}`);
