"use client"; // displaying and CRUD operations on existing recipes - Ash

import { useState } from "react";
import styled from "styled-components";
import type {Recipes} from "@/types";

type Recipe = Omit<Recipes, "_id"> & { _id: string; };

const StyledContainer = styled.div`
    width: 80%;
    margin: 30px auto;
`;

const StyledInput = styled.input`
    padding: 10px;
    margin: 8px 0;
    width: 100%;
`;

const StyledButton = styled.button`
    padding: 10px 20px;
    margin: 5px;
    background: green;
    color: white;
    border: none;
`;

const StyledText = styled.textarea`
    padding: 10px;
    margin: 8px 0;
`;

const StyledCard = styled.div`
    padding: 15px;
    margin: 15px 0;
    border: 1px solid antiquewhite;
    border-radius: 5px;
`;

export default function RecipeLibrary() {

    const [user, setUser] = useState("");
    const [recipes, setRecipes] = useState<Recipe[]>([]);

    // for recipe obj fields
    const [name, setName] = useState("");
    const [ingredients, setIngredients] = useState("");
    const [instructions, setInstructions] = useState("");

    const [error, setError] = useState("");

    // for read operation
    async function loadRecipes() {
        try {
            const response = await fetch(
                "/api/recipes?user=" + encodeURIComponent(user)
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.error);
                return;
            }

            setRecipes(data);
            setError("");

        } catch {
            setError("Could not load recipes.");
        }
    }

    // CREATE
    async function handleSubmit(e: { preventDefault: () => void }) {
        e.preventDefault();
        setError("");

        try {
            const recipe = {
                user: user,
                name: name,
                ingredients: ingredients.split("\n"),
                instructions: instructions.split("\n")
            };

            const response = await fetch("/api/recipes", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(recipe)
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error);
                return;
            }

            // Add new recipe to beginning of recipe list
            setRecipes([{
                ...recipe,
                _id: data._id
            }, ...recipes]);

            setName("");
            setIngredients("");
            setInstructions("");

        } catch {
            setError("Could not create recipe.");
        }
    }

    return (
        <StyledContainer>
            <h1>Recipe Library</h1>

            {/* Load Recipes */}
            <StyledInput
                placeholder="Username"
                value={user}
                onChange={(e) => setUser(e.target.value)}
            />

            <StyledButton onClick={loadRecipes}>
                Load Recipes
            </StyledButton>

            {/* Create Recipe */}
            <h2>Create Recipe</h2>

            <form onSubmit={handleSubmit}>
                <StyledInput
                    placeholder="Recipe Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <StyledText
                    placeholder="Ingredients (one per line)"
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    required
                />

                <StyledText
                    placeholder="Instructions (one per line)"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    required
                />

                <StyledButton type="submit">
                    Create Recipe
                </StyledButton>
            </form>

             {/*To display Recipes */}
            <h2>Recipe Library</h2>

            {recipes.map((recipe) => (
                <StyledCard key={recipe._id}>
                    <h3>{recipe.name}</h3>
                    <h4>Ingredients</h4>
                    <ul>
                        {recipe.ingredients.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>

                    <h4>Instructions</h4>
                    <ol>
                        {recipe.instructions.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ol>
                </StyledCard>
            ))}
        </StyledContainer>
    );
}