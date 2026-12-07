/*
  MenuPage.tsx
  Author: Mithun Makam

  This page shows the weekly menu for one dining hall. The hall comes from the URL
  (for example /menu/warren) using the useParams() function, and students pick the day and meal from dropdowns to view the available dishes for specific meals
*/

import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import styled from "styled-components";
import { menus } from "../data/menus";

const Container = styled.main`
    min-height: 100vh;
    padding: 50px 30px;
`;

const Heading = styled.h1`
    color: darkred;
    text-align: center;
    font-size: calc(21px + 1vw);
    margin-bottom: 30px;
`;

// Row of buttons for switching between halls
const HallTabs = styled.div`
    display: flex;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 30px;
`;

// $active is true for the hall we are looking at, so it shows up in darkred and text is white
const HallTab = styled(Link)<{ $active: boolean }>`
    padding: 10px 18px;
    border-radius: 20px;
    border: 1px solid darkred;
    background-color: ${(props) => props.$active ? "darkred" : "white"};
    color: ${(props) => props.$active ? "white" : "darkred"};
`;

// Holds the day and meal dropdowns side by side
const Filters = styled.div`
    display: flex;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
    margin-bottom: 40px;
`;

// Puts a label on top of its dropdown
const FilterGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

const Dropdown = styled.select`
    padding: 12px;
    border: 1px solid lightgray;
    border-radius: 8px;
    font-size: calc(13px + 0.2vw);
    background-color: white;
    min-width: 180px;
`;

// Three dishes per row, one per row on phones
const MenuGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr); // makes 3 columns with equal spacing
    gap: 20px;
    max-width: 1000px;
    margin: 0 auto;

    @media (max-width: 1000px) {
        grid-template-columns: 1fr; // when screen shrinks only one column
    }
`;

const DishCard = styled.div`
    background-color: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 4px 12px lightgray;
`;

const DishName = styled.h2`
    color: darkred;
    font-size: calc(16px + 0.4vw);
    margin-bottom: 10px;
`;

const Message = styled.p`
    text-align: center;
    font-size: calc(12px + 0.4vw);
`;

// The halls students can switch between
const halls = [
    { id: "marciano", name: "Marciano Commons" },
    { id: "warren", name: "Warren Towers" },
    { id: "west", name: "West Campus" },
    { id: "fenway", name: "Fenway Dining Hall" },
];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const meals = ["Breakfast", "Lunch", "Dinner"];

export default function MenuPage() {

    // Read the hall out of the URL, e.g. "warren" from /menu/warren by default it is marciano
    const { hallId = "marciano" } = useParams();

    // The day and meal the student picked from the dropdowns, by default its monday lunch
    const [day, setDay] = useState("Monday");
    const [meal, setMeal] = useState("Lunch");

    // Look for the menu that matches all three choices
    const selectedMenu = menus.find(
        (menu) => menu.hall === hallId && menu.day === day && menu.meal === meal
    );

    return (
        <Container>
            <Heading>Weekly Dining Menus</Heading>

            {/* Each tab links to /menu/<hall>, so the URL always matches the hall shown */}
            {/*Maps through each of the halls and displays them each as a tab and stores which one is being currently displayed with the $active boolean prop*/}
            <HallTabs>
                {halls.map((hall) => (
                    <HallTab
                        key={hall.id}
                        to={`/menu/${hall.id}`}
                        $active={hall.id === hallId}
                    >
                        {hall.name}
                    </HallTab>
                ))}
            </HallTabs>

            <Filters>
                <FilterGroup>
                    <label htmlFor="day">Day</label>
                    {/*maps through all the days in the days array and displays them as options*/}
                    <Dropdown id="day" value={day} onChange={(e) => setDay(e.target.value)}>
                        {days.map((day) => (
                            <option key={day} value={day}>{day}</option>
                        ))}
                    </Dropdown>
                </FilterGroup>

                <FilterGroup>
                    <label htmlFor="meal">Meal</label>
                    {/*maps through all the meals in the meals array and displays them as options*/}
                    <Dropdown id="meal" value={meal} onChange={(e) => setMeal(e.target.value)}>
                        {meals.map((meal) => (
                            <option key={meal} value={meal}>{meal}</option>
                        ))}
                    </Dropdown>
                </FilterGroup>
            </Filters>

            {/* Maps through the dishes in the selected menu if we found a menu, otherwise it shows a message */}
            {selectedMenu ? (
                <MenuGrid>
                    {selectedMenu.dishes.map((dish) => (
                        <DishCard key={dish.id}>
                            <DishName>{dish.name}</DishName>
                            <p>{dish.vegetarian ? "Vegetarian" : "Non-Vegetarian"}</p>
                        </DishCard>
                    ))}
                </MenuGrid>
            ) : (
                <Message>
                    {halls.find((hall) => hall.id === hallId)
                        ? "No menu available for this selection."
                        : "Dining hall not found. Choose one of the halls above."}
                </Message>
            )}
        </Container>
    );
}
