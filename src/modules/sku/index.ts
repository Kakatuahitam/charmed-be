// Controller handle HTTP related eg. routing, request validation
import { Elysia } from 'elysia'

import { SKU } from './service'
// import { AuthModel } from './model'

export const sku = new Elysia({ prefix: '/skus' })
  .get(
    '/',
    async ({ body }) => {
      const response = await SKU.getSKUs()
			return response
		}
	)
  .post(
    '/',
		async ({ body }) => {
      const response = await SKU.addSKU(body)
			return response
		}
	)
  .post(
    '/get',
		async ({ body }) => {
      const response = await SKU.getSKU(body)
			return response
		}
	)
