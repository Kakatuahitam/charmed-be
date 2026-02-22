// Controller handle HTTP related eg. routing, request validation
import { Elysia } from 'elysia'

import { Auth } from './service'
import { AuthModel } from './model'

export const auth = new Elysia({ prefix: '/auth' })
  .post(
    '/log-in',
		async ({ body, cookie: { session } }) => {
      const response = await Auth.logIn(body)

			session.value = response.token

			return response
		}
	)
