const { customAlphabet } = require('nanoid');
const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

export function generateID(length){
  const nanoid = customAlphabet(alphabet, length)
  const id = nanoid()
  return id
}
