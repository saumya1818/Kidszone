require('dotenv').config()
const { PrismaClient } = require('@prisma/client')
const { hashPassword } = require('./password.cjs')
const prisma = new PrismaClient()
async function main() {
 const username = process.env.ADMIN_USERNAME?.trim()
 const password = process.env.ADMIN_PASSWORD
 if (!username || !password || password.length < 12) throw new Error('Set ADMIN_USERNAME and ADMIN_PASSWORD (at least 12 characters) in the current process environment.')
 const result = await prisma.$executeRaw`INSERT INTO admins (username, password_hash) SELECT ${username}, ${await hashPassword(password)} WHERE NOT EXISTS (SELECT 1 FROM admins)`
 if (!result) throw new Error('An admin already exists; no account was created.')
 console.log('Initial admin account created.')
}
main().catch(() => { console.error('Admin creation failed. Check the input, database connection, and whether an admin already exists.'); process.exitCode = 1 }).finally(() => prisma.$disconnect())
