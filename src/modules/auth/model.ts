// Model define the data structure and validation for the request and response
import { t } from 'elysia'

export namespace AuthModel {
	// Define a DTO for Elysia validation
	export const logInBody = t.Object({
		username: t.String(),
		password: t.String(),
	})

	// export const logInResponse = t.Object({
	// 	user: t.Object({}),
	// 	token: t.String(),
	// })

	export const logInResponse = t.Object({
		_id: t.String(),
		username: t.String(),
		email: t.String(),
		firstname: t.String(),
		lastname: t.String(),
		roleID: t.String(),
		dateCreated: t.Date(),
		lastModified: t.Date()
	})
	export const logInInvalidCreds = t.Literal('Username or password do not matches')
	export const logInInvalidVerified = t.Literal('Account not verified')

	// Define it as TypeScript type
	// Repeat for other models

	export type logInBody = typeof logInBody.static
	export type logInResponse = typeof logInResponse.static
	export type logInInvalidCreds = typeof logInInvalidCreds.static
	export type logInInvalidVerified = typeof logInInvalidVerified.static
}
