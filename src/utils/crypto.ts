import { createHash } from 'crypto'

export function sha256(password: string): string {
  return createHash('sha256').update(password).digest('hex')
}
export function hashPassword(password: string) {
  return sha256(password + process.env.PASSWORD_SECRET)
}
