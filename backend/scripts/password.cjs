const { scrypt, randomBytes, timingSafeEqual } = require('node:crypto')
const { promisify } = require('node:util')
const derive = promisify(scrypt)
async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const key = await derive(password, salt, 64)
  return `scrypt:${salt}:${key.toString('hex')}`
}
async function verifyPassword(password, encoded) {
  const [algorithm, salt, hash] = String(encoded || '').split(':')
  if (algorithm !== 'scrypt' || !/^[0-9a-f]{32}$/.test(salt || '') || !/^[0-9a-f]{128}$/.test(hash || '')) return false
  const key = await derive(password, salt, 64)
  return timingSafeEqual(key, Buffer.from(hash, 'hex'))
}
module.exports = { hashPassword, verifyPassword }
