"use client";
//updated to work with react, so we can add styling
import { useState } from "react";
import styled from 'styled-components';

//recipe search!!
//type in a dish and TheMealDB sends back dishes
//aidan bulovic made this page

const SEARCH_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

//make button prettier
const StyledButton = styled.button`
    background-color: green;
    color: white;
    padding: 10px 16px;
    border: none;
    border-radius: 4px`;

//make input prettier
const StyledInput = styled.input`
    padding: 10px 14px;
    color: black`;

const StyledH2 = styled.h2`
    font-family: Arial, sans-serif;`;

//keeps everything centered on the page
const StyledPage = styled.div`
    max-width: 900px;
    margin: 0 auto;
    padding: 24px;
    font-family: Arial, sans-serif`;

//green title to match the button
const StyledH1 = styled.h1`
    color: green;
    margin-bottom: 16px`;

//puts the input and button next to each other
const StyledForm = styled.form`
    display: flex;
    gap: 8px;
    margin-bottom: 16px`;

//grid so the results show up as cards
const StyledList = styled.ul`
    list-style: none;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px`;

//each recipe card
const StyledItem = styled.li`
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 12px;
    background-color: #fafafa`;

//picture fills the card
const StyledImg = styled.img`
    width: 100%;
    border-radius: 6px`;

//gray text for loading and no recipes
const StyledMessage = styled.p`
    color: gray;
    font-style: italic`;


export default function RecipeSearch() {
    const [text, setText] = useState("");
    const [meals, setMeals] = useState([]);
    //recipes from our database
    const [saved, setSaved] = useState([]);
    const [message, setMessage] = useState("");

    async function runSearch(event) {
        //stops form from refreshing
        event.preventDefault();

        if (text.trim() === "") {
            setMessage("search for something!");
            return;
        }

        setMessage("loading");

        try {
            const res = await fetch(SEARCH_URL + encodeURIComponent(text));
            const data = await res.json();

            //also search the recipes people saved in the library
            //aidan bulovic
            const savedRes = await fetch("/api/recipes?name=" + encodeURIComponent(text));
            //if the database doesnt work still show themealdb results
            const savedData = savedRes.ok ? await savedRes.json() : [];
            setSaved(savedData);

            //null when theres no recipes
            if (data.meals === null) {
                setMeals([]);
                //only say no recipes if the database didnt find any either
                setMessage(savedData.length === 0 ? "no recipes" : "");
            } else {
                setMeals(data.meals);
                setMessage("");
            }
        } catch (e) {
            console.log("error: " + e);
            //so it doesnt get stuck on loading
            setMessage("something went wrong, try again");
        }
    }

    return(
        <StyledPage>
            <StyledH1>Recipe Search</StyledH1>
            <StyledForm onSubmit={runSearch}>
                <StyledInput
                    type="text"
                    value={text}
                    placeholder="ex: chicken"
                    onChange={(event) => setText(event.target.value)}
                />
                <StyledButton type="submit">Search</StyledButton>
            </StyledForm>

            {message !== "" && <StyledMessage>{message}</StyledMessage>}

            {/*saved recipes from the database go first*/}
            {saved.length > 0 && <StyledH2>Saved Recipes</StyledH2>}
            <StyledList>
                {saved.map((recipe) => (
                    <StyledItem key={recipe._id}>
                        <StyledH2>{recipe.name}</StyledH2>
                        <p>by {recipe.user}</p>
                        <p>{recipe.ingredients.join(", ")}</p>
                    </StyledItem>
                ))}
            </StyledList>

            {/*themealdb results under the saved ones*/}
            {saved.length > 0 && meals.length > 0 && <StyledH2>More Recipes</StyledH2>}
            <StyledList>
                {meals.map((meal) => (
                    <StyledItem key={meal.idMeal}>
                        <StyledH2>{meal.strMeal}</StyledH2>
                        <StyledImg src={meal.strMealThumb} alt={meal.strMeal} />
                        <p>{meal.strCategory}, {meal.strArea}</p>
                    </StyledItem>
                ))}
            </StyledList>
        </StyledPage>
    );
}
