/*
  VotePage.tsx
  Responsible: Tanvi Khandelwal

  This is the "Vote for the Next Menu" page of our dining website. For each
  meal of the next day (Breakfast, Lunch, Dinner), students see three dish
  options and vote for the one they want. In reality we would ensure that there is a voting deadline enforced
  so that dining halls have time to accomodate student requests

  FILE ORGANIZATION
  1. Interfaces: TypeScript types describing a dish and a meal
  2. Data: the meals and dishes (hard-coded because there's no backend)
  3. Styled components: CSS attached to React components
  4. MealVote: shows ONE meal and handles voting for it
  5. VotePage: the main page, which renders one MealVote per meal

*/

import { useState } from "react"; // React hook that lets a component remember a value and re-render when it changes
import styled from "styled-components"; // Lets us write CSS inside JS; styles are scoped to each component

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

const mealChoices: MealChoices[] = [ // All menu data, hard-coded since there's no backend; a real app would fetch this from a server or api
    {
        meal: "Breakfast",
        dishes: [ // Three breakfast options
            { name: "Garden Vegetable Omelet", description: "Eggs with spinach, peppers, and tomatoes, served with toast.", dietaryNote: "Vegetarian · Contains eggs and wheat", sampleVotes: 24 },
            { name: "French Toast", description: "Golden French toast with berries and maple syrup.", dietaryNote: "Vegetarian · Contains eggs, milk, and wheat", sampleVotes: 20 },
            { name: "Banana bowl", description: "Warm oats topped with banana, cinnamon, and brown sugar.", dietaryNote: "Plant-based ingredients", sampleVotes: 18 },
        ],
    },
    {
        meal: "Lunch",
        dishes: [ // Three lunch options
            { name: "Grilled Chicken Rice Bowl", description: "Grilled chicken with rice, roasted vegetables, and lemon dressing.", dietaryNote: "Non-vegetarian", sampleVotes: 38 },
            { name: "Black Bean Burrito", description: "Black beans, rice, corn, and salsa wrapped in a tortilla.", dietaryNote: "Vegetarian · Contains wheat", sampleVotes: 29 },
            { name: "Margherita Pizza", description: "Pizza with tomato sauce, mozzarella, and basil.", dietaryNote: "Vegetarian · Contains milk and wheat", sampleVotes: 35 },
        ],
    },
    {
        meal: "Dinner",
        dishes: [ // Three dinner options
            { name: "Marinara Pasta", description: "Pasta with seasonal vegetables and a light tomato sauce.", dietaryNote: "Vegetarian · Contains wheat", sampleVotes: 31 },
            { name: "Baked Salmon", description: "Baked salmon with roasted potatoes and green beans.", dietaryNote: "Non-vegetarian · Contains fish", sampleVotes: 27 },
            { name: "Tofu Vegetable Stir Fry", description: "Tofu and mixed vegetables over steamed rice.", dietaryNote: "Vegetarian · Contains soy", sampleVotes: 22 },
        ],
    },
];

// Outer page wrapper
const Container = styled.main`
    min-height: 100vh;      /* at least the full screen height */
    max-width: 1100px;      /* stops content stretching too wide */
    margin: 0 auto;         /* centers the page horizontally */
    padding: 50px 30px;     /* space around the content */
`;

// Page title "Vote for the Next Menu"
const Heading = styled.h1`
    color: darkred;
    text-align: center;
    font-size: calc(21px + 1vw);
    margin-bottom: 15px;
`;

// Short instructions under the title
const Introduction = styled.p`
    text-align: center;
    line-height: 1.5;       /* easier-to-read line spacing */
    margin-bottom: 25px;
`;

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


function MealVote({ meal, dishes }: MealChoices) { // Shows ONE meal; props are destructured and typed with MealChoices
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

export default function VotePage() { // Main page component; "export default" lets the router/App import it
    return (
        <Container>
            <Heading>Vote for the Next Menu</Heading>
            <Introduction>Three meals. Three choices each. Pick one dish per meal that you would like to see served.</Introduction>
            {mealChoices.map((meal) => ( // One MealVote per meal; each has its own state, so meals don't affect each other
                <MealVote key={meal.meal} /* unique key (eg. "Breakfast") */ meal={meal.meal} dishes={meal.dishes} /* data passed down to the child as props */ />
            ))}
        </Container>
    );
}
