/*
  VotePage.tsx
  Responsible: Tanvi Khandelwal

  This is the "Vote for the Next Menu" page of our dining website. For each
  meal of the next day (Breakfast, Lunch, Dinner), students see three dish
  options and vote for the one they want. In reality we would ensure that there is a voting deadline enforced
  so that dining halls have time to accomodate student requests

  FILE ORGANIZATION
  1. Data: the meals and dishes (hard-coded because there's no backend)
  2. Styled components: the page wrapper, title, and introduction
  3. VotePage: renders one imported MealVote per meal

  MealVote, its prop interfaces, and its card styles are in extracomponents/MealVote.tsx.

*/

import MealVote from "../extracomponents/MealVote"; // shows one meal and handles its voting controls
import styled from "styled-components"; // Lets us write CSS inside JS; styles are scoped to each component

const mealChoices = [ // All menu data, hard-coded since there's no backend; a real app would fetch this from a server or api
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
