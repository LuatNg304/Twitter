import User from '~/models/schemas/User.schemas'
import databaseService from './database.services'

class UsersService {
  async register(paylod: { email: string; password: string }) {
    const { email, password } = paylod
    const result = await databaseService.users.insertOne(
      new User({
        email,
        password
      })
    )
    return result
  }
}
const usersService = new UsersService()
export default usersService
//tao object tu class UsersService
