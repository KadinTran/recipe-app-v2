// Code done by: Kadin
// adapted from my mp-5
import { NextResponse } from 'next/server';
import type { Recipes } from '@/types';
import {addRecipe, deleteRecipe, getByUser, searchByName, updateRecipe} from "@/app/lib/mongodb";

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

    else if (!user) {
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

export async function PUT(request: Request) {
    try {
        const body = await request.json();
        const { _id, ...recipe } = body;

        if (!_id) {
            return NextResponse.json(
                { error: 'Recipe ID required' },
                { status: 400 }
            );
        }

        if ( //allows for PUT to happen if not all fields are updated
            (recipe.name !== undefined && !recipe.name) ||
            (recipe.user !== undefined && !recipe.user) ||
            (recipe.ingredients !== undefined && !Array.isArray(recipe.ingredients)) ||
            (recipe.instructions !== undefined && !Array.isArray(recipe.instructions))
        ) {
            return NextResponse.json(
                { error: 'Invalid recipe data' },
                { status: 400 }
            );
        }

        const result = await updateRecipe(_id, recipe);

        if (!result) {
            return NextResponse.json(
                { error: 'Invalid recipe ID' },
                { status: 400 }
            );
        }

        if (result.matchedCount === 0) {
            return NextResponse.json(
                { error: 'Recipe not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: 'Recipe updated successfully' },
            { status: 200 }
        );

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: 'Failed to update recipe' },
            { status: 500 }
        );
    }
}

// EXAMPLE of a PUT (to replace a recipe with newer fields) call in front end (client side)
//const response = await fetch('/api/recipes', {
//     method: 'PUT',
//     headers: {
//         'Content-Type': 'application/json'
//     },
//     body: JSON.stringify({
//         _id: OLD_recipe._id, //id is required
            // this part below can be as many or as little of the fields that you want to update
//         instructions: new_recipe.instructions
//     })
// });
//
// const data = await response.json();

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { error: 'Recipe ID required' },
                { status: 400 }
            );
        }

        const result = await deleteRecipe(id);

        if (!result) {
            return NextResponse.json(
                { error: 'Invalid recipe ID' },
                { status: 400 }
            );
        }

        if (result.deletedCount === 0) {
            return NextResponse.json(
                { error: 'Recipe not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: 'Recipe deleted successfully' },
            { status: 200 }
        );

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: 'Failed to delete recipe' },
            { status: 500 }
        );
    }
}

// EXAMPLE of a DELETE (by the id) call in front end (client side)
// const response = await fetch(`/api/recipes?id=${recipe._id}`, {
//     method: 'DELETE'
// });
//
// const data = await response.json();