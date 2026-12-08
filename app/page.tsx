import RecipeSearch from "./components/RecipeSearch"; // homepage - Lily Shi did this page
import RecipeLibrary from "./components/RecipeLibrary";
import styled from "styled-components";

// main homepage styling
const StyledHomeContainer = styled.main`
    min-height: 100vh;
    padding: 24px;
    font-family: Arial, sans-serif;
    text-align: center;
    color: green;
    background-color: #F5F5E9;
`;

const StyledHomeHeader = styled.header`
    padding: 40px 24px;
    h1 {
        color: green;
        margin-bottom: 20px;
        font-size: 44px;
    }
    p {
        color: black;
        margin-bottom: 24px;
        font-size: 18px;
    }
`;

const StyledNavigation = styled.nav`
    margin: 24px 0;
    a {
        color: green;
        font-weight: bold;
        margin: 0 10px;
        font-size: 17px;
    }
    a:hover {
        text-decoration: underline;
    }
`;

const StyledSection = styled.section`
    max-width: 900px;
    margin: 0 auto;
    padding: 40px 24px;
    text-align: center;
    h1, h2, h3 {
        color: green;
    }
`;

// added green divider between different sections
const StyledDivider = styled.hr`
    max-width: 1100px;
    margin: 20px auto;
    border: none;
    border-top: 2px solid #8EA66B;
`;

// main homepage component
export default function Home() {
    return (
        <StyledHomeContainer>
            <StyledHomeHeader>
                <h1>My Recipe App</h1>
                <p>Search for recipes and manage your own personal recipe library</p>
                <StyledNavigation>
                    <a href="#search">Recipe Search</a>
                    {" | "}
                    <a href="#library">My Recipe Library</a>
                </StyledNavigation>
            </StyledHomeHeader>
            <StyledDivider />
            <StyledSection id="search">
                <RecipeSearch />
            </StyledSection>
            <StyledDivider />
            <StyledSection id="library">
                <RecipeLibrary />
            </StyledSection>
        </StyledHomeContainer>
    );
}
