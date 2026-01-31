import User from '~/models/schemas/User.schemas'
import databaseService from './database.services'
import { RegiterRequestBody } from '~/models/request/User.request'
import { hashPassword } from '~/utils/crypto'
import signToken from '~/utils/jwt'
import { TokenType } from '~/constants/enum'
import jwt from 'jsonwebtoken'
import 'dotenv/config'

class UsersService {
  private signAccessToken(user_id: string) {
    return signToken({
      payload: {
        user_id,
        token_type: TokenType.AccessToken
      },
      options: {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN as jwt.SignOptions['expiresIn']
      }
    })
  }
  private signRefreshToken(user_id: string) {
    return signToken({
      payload: {
        user_id,
        token_type: TokenType.RefreshToken
      },
      options: {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN as jwt.SignOptions['expiresIn']
      }
    })
  }
  async register(paylod: RegiterRequestBody) {
    const { email, password } = paylod
    const result = await databaseService.users.insertOne(
      new User({
        ...paylod,
        date_of_birth: new Date(paylod.date_of_birth),
        password: hashPassword(paylod.password)
      })
    )
    const user_id = result.insertedId.toString()
    const [access_token, refresh_token] = await Promise.all([
      this.signAccessToken(user_id),
      this.signRefreshToken(user_id)
    ])

    return {
      access_token,
      refresh_token
    }
  }
  async findByEmail(email: string) {
    const user = await databaseService.users.findOne({ email })
    return user
  }
}
const usersService = new UsersService()
export default usersService
//tao object tu class UsersService
