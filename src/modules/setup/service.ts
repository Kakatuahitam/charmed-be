// Service handle business logic, decoupled from Elysia controller
import { status } from 'elysia';
import { getDB } from "../../utils/mongoose";
import { parseCSV, unparseCSV } from "../../utils/csvParser";

// import csv from '~/migrations/SKUData.csv' with { type: 'text' };
import Papa from 'paparse';

// If the class doesn't need to store a property,
// you may use `abstract class` to avoid class allocation
export abstract class Setup {
  static async SKUData() {
    const csv = await parseCSV("~/migrations/username.csv")
    console.log(csv.data)



    return {message: `Setup Completed`};
	}
}
