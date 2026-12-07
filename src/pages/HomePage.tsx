/*
  HomePage.tsx
  AUTHOR: Mithun Makam
  The home page of BU Dining Connect. It introduces the app and shows a card for each BU dining hall so students can jump straight to the respective menus.
*/

import styled from "styled-components";
import DiningHallCard from "../extracomponents/DiningHallCard";

const Container = styled.main`
    min-height: 100vh;
    padding: 60px 30px;
    text-align: center;
`;

const Heading = styled.h1`
    color: darkred;
    font-size: calc(25px + 2vw);
    margin-bottom: 20px;
`;

const Description = styled.p`
    font-size: calc(14px + 0.4vw);
    margin-bottom: 50px;
`;

// Four cards in a row on big screens
const HallGrid = styled.div`
    display: grid;

    //creates 4 columns and gives each column equal amount of space
    grid-template-columns: repeat(4, 1fr);

    //leaves 25 px in between each of the columns
    gap: 25px;
    max-width: 1400px;
    margin: 0 auto;

    // Two per row on medium screens
    @media (max-width: 1000px) {
        grid-template-columns: repeat(2, 1fr);
    }

    // One per row on phones
    @media (max-width: 600px) {
        grid-template-columns: 1fr;
    }
`;

// The four dining halls stored in an array. If BU adds a new hall, we only need to add it here for it to update on the home page
const halls = [
    {
        id: "marciano",
        name: "Marciano Commons",
        description: "Explore the weekly menu at Marciano Commons.",
        image: "/images/marciano.jpg",
    },
    {
        id: "warren",
        name: "Warren Towers",
        description: "Explore the weekly menu at Warren Towers.",
        image: "/images/warren.jpeg",
    },
    {
        id: "west",
        name: "West Campus",
        description: "Explore the weekly menu at West Campus.",
        image: "/images/west.jpeg",
    },
    {
        id: "fenway",
        name: "Fenway Dining Hall",
        description: "Explore the weekly menu at Fenway Dining Hall.",
        image: "/images/fenway.jpeg",
    },
];

export default function HomePage() {
    return (
        <Container>
            <Heading>BU Dining Connect</Heading>
            <Description>Eat Better. Waste Less.</Description>

            {/* Make one card per hall by passing each hall's info down as props and mapping through the halls array*/}
            <HallGrid>
                {halls.map((hall) => (
                    <DiningHallCard
                        key={hall.id}
                        hallId={hall.id}
                        name={hall.name}
                        description={hall.description}
                        image={hall.image}
                    />
                ))}
            </HallGrid>
        </Container>
    );
}
