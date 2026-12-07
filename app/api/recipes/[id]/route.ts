// Code done by: Kadin

import { NextResponse } from 'next/server';
import {getByID} from '@/app/lib/mongodb';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const recipe = await getByID(id);

        if (!recipe) {
            return NextResponse.json(
                { error: 'Recipe not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(recipe, { status: 200 });

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: 'Failed to fetch recipe' },
            { status: 500 }
        );
    }
}

// EXAMPLE of a GET (for a recipe by id) call in front end (client side)
// const response = await fetch(`/api/recipes/${ID_HERE}`);
//
// const recipe = await response.json();