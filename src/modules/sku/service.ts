// Service handle business logic, decoupled from Elysia controller
import { status } from 'elysia';
import { getDB } from "../../utils/mongoose";
import { verifyPassword } from '../../utils/passwordManager';
import { encryptPayload } from '../../utils/token';
import { generateID } from '../../utils/nanoid';

// If the class doesn't need to store a property,
// you may use `abstract class` to avoid class allocation
export abstract class SKU {
  static async addSKU(body) {
    // const sku = await getDB().collection("users")
    //   .find().toArray()
    //
    // console.log(users);

    // const myDB = client.db("myDB");
    const sku = getDB().collection("skus");
    const doc = {
      _id: generateID(4),
      classification: body.classification,
      tier: body.tier,
      number: body.number,
      skuField: body.skuField,
      description: body.description,
      details: body.details
    };

    const result = await sku.insertOne(doc);

    return {message: `A document was inserted with the _id: ${result.insertedId}`};
	}

  static async getSKUs() {
    const skus = await getDB().collection("skus")
      .find().toArray()

    return skus;
	}

  static async getSKU(body) {
    const sku = await getDB().collection("skus").findOne({
      tier: body.tier,
      number: body.number
    });

    console.log(sku);
    console.log(body.tier);



    return sku;
  }
}
