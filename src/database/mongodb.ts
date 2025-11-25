import { MongoClient, ServerApiVersion } from "mongodb";
const uri = process.env.MONGO_URI;
if (!uri) {
  throw new Error("Mongodb URI is missing");
}

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

export const users = client.db("Test").collection("users");
