// Service handle business logic, decoupled from Elysia controller
import { status } from 'elysia';
import { getDB } from "../../utils/mongoose";
import { verifyPassword } from '../../utils/passwordManager';
import { encryptPayload } from '../../utils/token';

// If the class doesn't need to store a property,
// you may use `abstract class` to avoid class allocation
export abstract class User {
  static async getUsers() {
    const users = await getDB().collection("users")
      .find().toArray()

    console.log(users);

    return users;
	}
}
