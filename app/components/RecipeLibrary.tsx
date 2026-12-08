"use client"; // displaying and CRUD operations on existing recipes - Ash

import { useState } from "react";
import styled from "styled-components";
import type { Recipes } from "@/types";

type Recipe = Omit<Recipes, "_id"> & { _id: string };

const StyledInput = styled.input`
    padding: 10px;
    margin: 8px;
    width: 100%;
    max-width: 500px;
    
`;

const StyledButton = styled.button`
    background-color: green;
    color: white;
    padding: 10px 16px;
    border: none;
    border-radius: 4px;
`;

const StyledText = styled.textarea`
    padding: 10px;
    margin: 8px 0;
    width: 100%;
    font-family: Arial, sans-serif;
`;

const StyledCard = styled.div`
    padding: 15px;
    margin: 15px 0;
    border: 1px solid antiquewhite;
    border-radius: 15px;
    text-align: left;
    background-color: white;
`;

const StyledPage = styled.div`
    max-width: 900px;
    margin: 0 auto;
    padding: 24px;
    font-family: Arial, sans-serif;
`;

const StyledH1 = styled.h1`
    color: green;
    margin-bottom: 16px
`;

export default function RecipeLibrary() {
    const [user, setUser] = useState(""); // username functionality to save recipes per user
    const [recipes, setRecipes] = useState<Recipe[]>([]);

    // For recipe object fields
    const [name, setName] = useState("");
    const [ingredients, setIngredients] = useState("");
    const [instructions, setInstructions] = useState("");

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // for read operation
    async function loadRecipes() {
        setError("");
        setMessage("");

        const username = user.trim(); // trimming to remove extra whitespace

        if (!username) { // add username for operation
            setError("Please enter a username first.");
            setRecipes([]);
            return;
        }

        try {
            const response = await fetch(
                "/api/recipes?user=" + encodeURIComponent(username)
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || "Could not load recipes."); // err message for loading recipe
                return;
            }

            setRecipes(data); // fill in data for recipe library

            if (data.length === 0) { // message for user
                setMessage("No recipes found for this username. Feel free to make your own!");
            } else {
                setMessage("Recipes loaded successfully!");
            }

        } catch {
            setError("Error found, could not load recipes");
        }
    }

    // for create operation
    async function handleSubmit() {
        setError("");
        setMessage("");

        const username = user.trim();

        if (!username) {
            setError("Please enter a username before creating a recipe.");
            return;
        }

        if (!name.trim() || !ingredients.trim() || !instructions.trim()) {
            setError("Please complete all recipe fields.");
            return;
        }

        try { // making recipe object
            const recipe = {
                user: username,
                name: name,
                ingredients: ingredients.split("\n"),
                instructions: instructions.split("\n")
            };

            const response = await fetch("/api/recipes", { // html response for post method
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(recipe)
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || "Could not create recipe.");
                return;
            }

            setRecipes([
                {
                    _id: data._id,
                    user: recipe.user,
                    name: recipe.name,
                    ingredients: recipe.ingredients,
                    instructions: recipe.instructions
                }
            ].concat(recipes)); // adding recipe to existing list

            setName("");
            setIngredients("");
            setInstructions("");

            setMessage("Recipe has been created successfully!");

        } catch {
            setError("Error, could not create recipe");
        }
    }

    return (
        <StyledPage>
            <StyledH1>Recipe Library</StyledH1>

            {/* Enter Username for user*/}
            <StyledInput
                placeholder="Enter a username"
                value={user}
                onChange={(e) => {
                    setUser(e.target.value);
                    setRecipes([]);
                    setError("");
                    setMessage("");
                }}
            />

            {/* Load Recipes */}
            <StyledButton type="button" onClick={loadRecipes}>
                Load your recipes!
            </StyledButton>

            {/* Display err messages (Inspire From: Stack Overflow and TheOdinProject) */}
            {error && <p style={{ color: "red" }}>{error}</p>}
            {message && <p>{message}</p>}

            {/* Create recipe  component */}
            <h2>Create Recipe</h2>

            {/*used a form to create recipe*/}
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    void handleSubmit();
                }}
            >
                <StyledInput
                    placeholder="Recipe Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <StyledText
                    placeholder="Ingredients (One per line, please!)"
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    required
                />

                <StyledText
                    placeholder="Instructions (Also one per line, please!)"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    required
                />

                <StyledButton type="submit">
                    Create Recipe
                </StyledButton>
            </form>

            {/* Display the Recipes */}
            <h2>My Recipes</h2>

            {recipes.map((recipe) => (
                <StyledCard key={recipe._id}>
                    <h2>{recipe.name}</h2>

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
        </StyledPage>
    );
}
