import styled from "styled-components";
import {Recipe} from "@/app/interfaces/Recipe";

const RecipeContainer = styled.div`
    display: flex;
    flex-direction: column;
`;

export default function ArtCard(props: Recipe) {
    return (
        <RecipeContainer className="recipe-card">
            <h2>Name: {props.name}</h2>
            <h4>Estimated Time: {props.time}</h4>
            <p>Ingredients: {props.ingredients}</p>
            <p>Directions: {props.directions}</p>
            <br/>
        </RecipeContainer>
    )
}
