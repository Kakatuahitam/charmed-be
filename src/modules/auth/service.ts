// Service handle business logic, decoupled from Elysia controller
import { status } from 'elysia';
import { getDB } from "../../utils/mongoose";
import { verifyPassword } from '../../utils/passwordManager';
import { encryptPayload } from '../../utils/token';
import { AuthModel } from './model'

// If the class doesn't need to store a property,
// you may use `abstract class` to avoid class allocation
export abstract class Auth {
  static async logIn({ username, password }: AuthModel.logInBody) {
    // const user = await loginByUsername(username, password);

    const user = await getDB().collection("users")
      .findOne(
        { username },
        { projection: {
          _id: 1, username: 1, email: 1, firstname: 1, lastname: 1, roleID: 1, dateCreated: 1, lastModified: 1
        }}
      );

    if (!user) return status(
      401,
      'Username or password do not matches' satisfies AuthModel.logInInvalidCreds
    );

    const auth = await getDB().collection("auths")
      .findOne(
        { _id: user._id },
        { projection: { hash: 1 }}
      );

    if (!auth) return status(
      403,
      'Account have not been verified'
    );

    const passwordMatches = await verifyPassword(password, auth.hash);
    if (!passwordMatches) throw status(
      401,
      'Username or password do not matches' satisfies AuthModel.logInInvalidCreds
  	);

    const responseBody = await encryptPayload(user);

    return { token: responseBody };
	}
}
