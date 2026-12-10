// Code done by: Kadin
// adapted from my mp-5
import {Db, MongoClient, ObjectId} from 'mongodb';
import type { Recipes } from '@/types';

const MONGO_URI = process.env.MONGO_URI as string;
if (!MONGO_URI) {throw new Error("MongoDB URI doesn't exist");}

const DB_NAME = "recipe-app"
export const RECIPES = "recipes";

let client: MongoClient | null = null;
let db: Db | null = null;

async function connect(): Promise<Db> {
    if(!client) {
        client = new MongoClient(MONGO_URI);
        await client.connect();
    }
    return client.db(DB_NAME);
}

// Returns and ARRAY of all recipes by user
export async function getByUser(user: string) {
    if (!db){db = await connect();}
    const collection = db.collection<Recipes>(RECIPES);
    return collection.find({user : user}).toArray()
}

//finds recipes with the search text in the name, ignores caps
//added by aidan bulovic for recipe search
export async function searchByName(name: string) {
    if (!db){db = await connect();}
    const collection = db.collection<Recipes>(RECIPES);
    //escapes symbols so they get searched as normal text
    const safe = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return collection.find({name : {$regex: safe, $options: "i"}}).toArray()
}
// Adds the recipe and returns the id of the recipe mongoDB generates for it
export async function addRecipe(recipe: Omit<Recipes, '_id'>) {
    if (!db) {db = await connect();}
    const collection = db.collection<Recipes>(RECIPES);
    const result = await collection.insertOne(recipe as Recipes);
    return result.insertedId.toString();
}
// Updates recipe based on new inputs for fields
export async function updateRecipe(id: string, recipe: Partial<Recipes>) {
    if (!db) {db = await connect();}
    if (!ObjectId.isValid(id)) {return null;}
    const collection = db.collection<Recipes>(RECIPES);
    const result = await collection.updateOne(
        {_id: new ObjectId(id)}, //keep the same ID
        {$set: recipe} // $set makes sure only provided fields are updated
    );
    return result;
}
// finds recipe by _id and deletes it
export async function deleteRecipe(id: string) {
    if (!db) {db = await connect();}
    if (!ObjectId.isValid(id)) {return null;}
    const collection = db.collection<Recipes>(RECIPES);
    const result = await collection.deleteOne(
        {_id: new ObjectId(id)}
    );
    return result;
}