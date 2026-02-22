import { compareSync } from "bcrypt-ts";

export async function verifyPassword(pass, hash){
  return await compareSync(pass, hash);
}

// export async function loginByUsername(username, password){
//   // const users = getDB().collection("users");
//   // const user = await users.findOne({ username: username }, { projection: { _id: 1 }});
//
//   // const auths = getDB().collection("auths");
//   // const hash = await auths.findOne()
//
//
// }
