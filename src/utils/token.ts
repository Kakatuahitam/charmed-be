import { sign } from 'paseto-ts/v4';

export async function encryptPayload(payload){
  try {
    const token = await sign(
      process.env.SECRETKEY,
      payload,
      {
        footer: "encrypt",
        assertion: "charmedScout v0.0.1",
        addExp: true,
        addIat: true,
        validatePayload: true,
      }
    );

    return token;
  } catch(err){
    console.log("Error in encrypting payload: ", err)
  };
}
