"use client";
//client component: uses useState + fetch in the browser (needed in Next.js)
import { useState } from "react";
import styled from 'styled-components';


//recipe search!!
//type in a dish and TheMealDB sends back dishes

const SEARCH_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

const StyledButton = styled.button`
    background-color: green;
    color: white;
    padding: 10px 16px;
    border: none;
    border-radius: 4px`;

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
                <input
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
                        <h2>{meal.strMeal}</h2>
                        <img src={meal.strMealThumb} alt={meal.strMeal} width="150" />
                        <p>{meal.strCategory}, {meal.strArea}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
