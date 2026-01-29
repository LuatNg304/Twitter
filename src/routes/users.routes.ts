import { validate } from './../utils/validation'
import { Router } from 'express'

import { loginController, registerController } from '~/controllers/users.controller'
import { loginValidator, registerValidator } from '~/middlewares/users.middleware'
const usersRouter = Router()

usersRouter.post('/login', loginValidator, loginController)

usersRouter.post('/register', validate(registerValidator), registerController)
/*
post 
/register
body: {email, password, conFirmPassword,name, dateOfBirth}
*/
export default usersRouter
