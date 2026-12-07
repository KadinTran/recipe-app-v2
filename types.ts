// Code done by: Kadin
import {ObjectId} from "mongodb";

export type Recipes = {
    _id: ObjectId;
    user: string;
    name: string;
    ingredients: string[]
    instructions: string[]
}