import { Request, Response, NextFunction } from 'express'
import { checkSchema } from 'express-validator'
import usersService from '~/services/users.services'

export const loginValidator = (req: Request, res: Response, next: NextFunction) => {
  const { username, password } = req.body
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' })
  }
  next()
}
export const registerValidator = checkSchema({
  name: {
    notEmpty: true,
    isString: true,
    trim: true,
    isLength: {
      options: {
        min: 1,
        max: 100
      }
    }
  },
  email: {
    isEmail: true,
    notEmpty: true,
    trim: true,
    custom: {
      options: async (value) => {
        const email = await usersService.findByEmail(value)
        if (email !== null) {
          throw new Error('Email already exists')
        }
        return true
      }
    }
  },
  passWord: {
    notEmpty: true,
    isString: true,
    isLength: {
      options: {
        min: 8,
        max: 50
      }
    },
    isStrongPassword: {
      errorMessage:
        'Password must be at least 8 characters long and contain at least 1 lowercase, 1 uppercase, 1 number',

      options: {
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1
      }
    }
  },
  confirmPassword: {
    notEmpty: true,
    isString: true,
    isLength: {
      options: {
        min: 8,
        max: 50
      }
    },
    custom: {
      options: (value, { req }) => {
        if (value !== req.body.passWord) {
          throw new Error('Confirm password does not match password')
        }
        return true
      }
    }
  },
  dateOfBirth: {
    notEmpty: true,
    isISO8601: {
      options: {
        strict: true,
        strictSeparator: true
      }
    }
  }
})
