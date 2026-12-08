/*
  MealVote.tsx
  Responsible: Tanvi Khandelwal

  shows the choices for one meal and keeps track of the selected dish.
  VotePage passes the meal name and dishes in as props.
*/

import { useState } from "react";
import styled from "styled-components";

interface DishOption { // Shape of ONE dish; TypeScript errors if a field is missing or the wrong type
    name: string; // Dish title, also used as the unique key
    description: string; // Short description shown on the card
    dietaryNote: string; // Vegetarian / allergen info for students
    sampleVotes: number; // Fictional starting vote count for the demo
}

interface MealChoices { // Shape of ONE meal and its options
    meal: string; // "Breakfast", "Lunch", or "Dinner"
    dishes: DishOption[]; // Array of dishes (three per meal)
}

// Lays out the dish cards with CSS Grid
const MealGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);  /* three equal-width columns */
    gap: 20px;                              /* space between cards */

    @media (max-width: 750px) {             /* RESPONSIVE: on phones/small screens... */
        grid-template-columns: 1fr;         /* ...stack cards in one column */
    }
`;

// Wraps one whole meal (heading + message + cards)
const MealSection = styled.section`
    margin-bottom: 40px;
`;

// White card box for each dish
const MealCard = styled.article`
    background-color: white;
    border-radius: 12px;                    /* rounded corners */
    box-shadow: 0 4px 12px lightgray;       /* soft shadow so the card looks raised */
    padding: 25px;
`;

// Meal name ("Breakfast", "Lunch", "Dinner")
const MealHeading = styled.h2`
    color: darkred;
    font-size: calc(18px + 0.4vw);
    margin-bottom: 15px;
`;

// Dish name inside each card
const DishHeading = styled.h3`
    font-size: calc(16px + 0.4vw);
    margin-bottom: 15px;
`;

// Reusable paragraph for descriptions, notes, and status text
const Detail = styled.p`
    line-height: 1.5;
    margin-bottom: 15px;
`;

// Big bold vote count
const VoteTotal = styled.p`
    color: darkred;
    font-size: calc(22px + 0.4vw);
    font-weight: bold;
    margin-bottom: 8px;
`;

// The vote button
const VoteButton = styled.button`
    width: 100%; /* fills the card's width */
    background-color: darkred;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px;
    font-size: calc(13px + 0.2vw);
    cursor: pointer; /* hand cursor shows it's clickable */
`;

export default function MealVote({ meal, dishes }: MealChoices) { // Shows ONE meal; props are destructured and typed with MealChoices
    const [selectedDish, setSelectedDish] = useState(""); // One value for the whole meal: "" = no vote yet, otherwise the chosen dish's name

    return (
        <MealSection>
            <MealHeading>{meal /* meal name passed in as a prop */}</MealHeading>
            <Detail>
                {selectedDish === "" // Ternary (condition ? A : B) picks the status message
                    ? `Choose one dish for ${meal}.` // No vote yet: ask the user to choose
                    : `Your ${meal} vote: ${selectedDish}. You can change your choice below.`} {/* Already voted: confirm the choice */}
            </Detail>
            <MealGrid>
                {dishes.map((dish) => ( // .map() loops over the dishes and returns one card each, so the layout is written once
                    <MealCard key={dish.name} /* unique key so React can track each card in the list */>
                        <DishHeading>{dish.name}</DishHeading>
                        <Detail>{dish.description}</Detail>
                        <Detail>{dish.dietaryNote /* helps vegetarians and people with allergies */}</Detail>
                        <VoteTotal>{dish.sampleVotes + (selectedDish === dish.name ? 1 : 0) /* +1 only for the chosen dish; calculated on every render, so switching moves the vote automatically */} votes</VoteTotal>
                        {selectedDish === dish.name ? ( // Conditional rendering: is this the dish the user picked?
                            <Detail><strong>Your selected dish</strong></Detail> /* show a label instead of a button for the selected dish */
                        ) : (
                            <VoteButton type="button" onClick={() => setSelectedDish(dish.name) /* it only runs on click; updating state re-renders the component */}>
                                {selectedDish === "" ? `Vote for ${dish.name}` : `Change vote to ${dish.name}`} {/* Button text changes after the first vote */}
                            </VoteButton>
                        )}
                    </MealCard>
                ))}
            </MealGrid>
        </MealSection>
    );
}
