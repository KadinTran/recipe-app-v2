// Code done by: Kadin
// adapted from my mp-5
import {Db, MongoClient} from 'mongodb';

const MONGO_URI = process.env.MONGO_URI as string;
if (!MONGO_URI) {throw new Error("MongoDB URI doesn't exist");}

const DB_NAME = "recipe-app"
export const URL_SHORTENER = "recipes";

let client: MongoClient | null = null;
let db: Db | null = null;

async function connect(): Promise<Db> {
    if(!client) {
        client = new MongoClient(MONGO_URI);
        await client.connect();
    }
    return client.db(DB_NAME);
}