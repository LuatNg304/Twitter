import { Request, Response } from 'express'
import { ParamsDictionary } from 'express-serve-static-core'
import { RegiterRequestBody } from '~/models/request/User.request'
import User from '~/models/schemas/User.schemas'
import usersService from '~/services/users.services'

export const loginController = (req: Request, res: Response) => {
  const { email, password } = req.body
  if (email === 'luatluat304@gmail.com' && password === '123456') {
    return res.json({
      message: 'Login successful'
    })
  }
  return res.status(400).json({
    message: 'Invalid username or password'
  })
}

export const registerController = async (req: Request<ParamsDictionary, any, RegiterRequestBody>, res: Response) => {
  try {
    const result = await usersService.register(req.body)

    return res.status(200).json({
      success: true,
      message: 'Register successful',
      result: result
    })
  } catch (error) {
    return res.status(400).json({
      message: 'Register failed: ' + (error as Error).message
    })
  }
}
