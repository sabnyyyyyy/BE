import * as crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';

function getEncryptionKey(): Buffer {
  const keyHex = process.env.ENCRYPTION_KEY;

  if (!keyHex) {
    throw new Error(
      'ENCRYPTION_KEY not found',
    );
  }

  const key = Buffer.from(
    keyHex,
    'hex',
  );

  if (key.length !== 32) {
    throw new Error(
      'ENCRYPTION_KEY must be 32 bytes',
    );
  }

  return key;
}

export function encrypt(
  text: string,
): string {
  const ENCRYPTION_KEY =
    getEncryptionKey();

  const iv = crypto.randomBytes(16);

  const cipher =
    crypto.createCipheriv(
      ALGORITHM,
      ENCRYPTION_KEY,
      iv,
    );

  let encrypted = cipher.update(
    text,
    'utf8',
    'hex',
  );

  encrypted += cipher.final('hex');

  const authTag =
    cipher.getAuthTag();

  return [
    iv.toString('hex'),
    authTag.toString('hex'),
    encrypted,
  ].join(':');
}

export function decrypt(
  encryptedData: string,
): string {
  const ENCRYPTION_KEY =
    getEncryptionKey();

  const [
    ivHex,
    authTagHex,
    encrypted,
  ] = encryptedData.split(':');

  const decipher =
    crypto.createDecipheriv(
      ALGORITHM,
      ENCRYPTION_KEY,
      Buffer.from(ivHex, 'hex'),
    );

  decipher.setAuthTag(
    Buffer.from(authTagHex, 'hex'),
  );

  let decrypted = decipher.update(
    encrypted,
    'hex',
    'utf8',
  );

  decrypted += decipher.final(
    'utf8',
  );

  return decrypted;
}