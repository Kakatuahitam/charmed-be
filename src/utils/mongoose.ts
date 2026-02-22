import mongoose from "mongoose";
import type { Db } from "mongodb";

let db: Db | null = null;

export async function initMongo(uri: string): Promise<mongoose.Connection> {
  await mongoose.connect(uri, {
    maxPoolSize: 10,
    minPoolSize: 2
  });

  db = mongoose.connection.useDb("charmedScout").db;
  return db;
}

export function getDB(): Db {
  if (!db) {
    throw new Error("MongoDB connection not initialized");
  }

  return db;
}
