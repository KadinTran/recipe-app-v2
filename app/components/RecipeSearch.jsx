"use client";
//updated to work with react, so we can add styling
import { useState } from "react";
import styled from 'styled-components';


//recipe search!!
//type in a dish and TheMealDB sends back dishes
//aidan bulovic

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
    font-family: "Arial, Sans-Serif;"`;


export default function RecipeSearch() {
    const [text, setText] = useState("");
    const [meals, setMeals] = useState([]);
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

            //null when theres no recipes
            if (data.meals === null) {
                setMeals([]);
                setMessage("no recipes");
            } else {
                setMeals(data.meals);
                setMessage("");
            }
        } catch (e) {
            console.log("error: " + e);
        }
    }

    return(
        <div>
            <h1>Recipe Search</h1>
            <form onSubmit={runSearch}>
                <StyledInput
                    type="text"
                    value={text}
                    placeholder="ex: chicken"
                    onChange={(event) => setText(event.target.value)}
                />
                <StyledButton type="submit">Search</StyledButton>
            </form>

            {message !== "" && <p>{message}</p>}

            <ul>
                {meals.map((meal) => (
                    <li key={meal.idMeal}>
                        <StyledH2>{meal.strMeal}</StyledH2>
                        <img src={meal.strMealThumb} alt={meal.strMeal} width="150" />
                        <p>{meal.strCategory}, {meal.strArea}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
