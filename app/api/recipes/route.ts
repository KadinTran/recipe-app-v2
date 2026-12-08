// Code done by: Kadin
// adapted from my mp-5
import { NextResponse } from 'next/server';
import type { Recipes } from '@/types';
import {addRecipe, getByUser, searchByName} from "@/app/lib/mongodb";

export async function POST(request: Request) {
    try {
        const recipe: Omit<Recipes, '_id'> = await request.json();

        if (
            !recipe.name ||
            !recipe.user ||
            !Array.isArray(recipe.ingredients) ||
            !Array.isArray(recipe.instructions)
        ) {
            return NextResponse.json(
                { error: 'Invalid recipe data' },
                { status: 400 }
            );
        }

        const id = await addRecipe(recipe);

        return NextResponse.json(
            { message: 'Recipe created successfully', _id: id },
            { status: 201 }
        );

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: 'Failed to create recipe' },
            { status: 500 }
        );
    }
}

// EXAMPLE of a POST call in front end (client side)
// const response = await fetch('/api/recipes', {
//     method: 'POST',
//     headers: {
//         'Content-Type': 'application/json'
//     },
//     body: JSON.stringify(recipe) //assuming recipe is defined somewhere else
// });
//
// const data = await response.json();

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const user = searchParams.get('user');
    const name = searchParams.get('name');

    //if theres a name search by name instead of user
    //added by aidan bulovic
    if (name) {
        const recipes = await searchByName(name);
        return NextResponse.json(recipes);
    }

    if (!user) {
        return NextResponse.json(
            { error: 'User required' },
            { status: 400 }
        );
    }

    const recipes = await getByUser(user);
    return NextResponse.json(recipes);
}

// EXAMPLE of a GET (for the recipes of the user) call in front end (client side)
//const response = await fetch('/api/recipes?user= USERNAME_HERE');
//
// const recipes = await response.json();