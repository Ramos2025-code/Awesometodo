require("dotenv").config();
const { MongoClient, ServerApiVersion } = require("mongodb");

const uri =
  process.env.MONGODB_URI ||
  process.env.MONGO_URL ||
  "mongodb://127.0.0.1:27017/";

const options = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
};

let client;
const connectToMongoDB = async () => {
  if (!client) {
    try {
      client = await MongoClient.connect(uri, options);
      console.log("Connected to MongoDB");
    } catch (error) {
      client = undefined;
      throw error;
    }
  }
  return client;
};

const getConnectedClient = () => client;
const getCollection = (name = "todos") => {
  if (!client) {
    throw new Error("MongoDB client is not connected");
  }

  return client.db("todosdb").collection(name);
};

module.exports = { connectToMongoDB, getConnectedClient, getCollection };
