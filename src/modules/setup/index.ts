// Controller handle HTTP related eg. routing, request validation
import { Elysia } from 'elysia'

import { Setup } from './service'
// import { AuthModel } from './model'

export const setup = new Elysia({ prefix: '/admin/setup' })
  .post(
    '/',
		async ({ body }) => {
      let result = {}

      switch(body.command){
        case "setupSKUData":
          const response = await Setup.SKUData();
          result = response;
          break;

        default:
          result = { error: "Unknown command" };
      }

      return result;
		}
	)
