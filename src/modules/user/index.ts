// Controller handle HTTP related eg. routing, request validation
import { Elysia } from 'elysia'

import { User } from './service'
// import { AuthModel } from './model'

export const user = new Elysia({ prefix: '/users' })
  .get(
    '/',
		async ({ }) => {
      const response = await User.getUsers()
      
			return response
		}
	)
