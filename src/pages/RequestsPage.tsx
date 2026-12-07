/*
RequestsPage.tsx
Written by: Arhaan Gulati
Page to take requests for special events by clubs at BU, we are using a form based approach to take requests
*/

// useState lets the component remember values (the form inputs and the list of requests)
import { useState } from "react";
// styled-components lets us write CSS inside the file and attach it to an HTML element
import styled from "styled-components";

// Describes what one club request looks like
interface ClubRequest {
    id: number;            // unique number for each request, used as the key when listing them
    club: string;          // club or organization name
    event: string;         // name of the event
    date: string;          // event date (the date input gives it as text like "2026-12-04")
    hall: string;          // which dining hall the event is at
    attendees: number;     // how many people are coming
    food: string;          // food the club is asking for
    dietaryNeeds: string;  // any dietary needs (optional in the form)
}

// these requests give us something to display as an example for what is required before anyone fills out the form
const sampleRequests: ClubRequest[] = [
    {
        id: 1,
        club: "BU Photography Club",
        event: "End-of-Semester Photo Showcase",
        date: "2026-12-04",
        hall: "Warren Towers",
        attendees: 30,
        food: "Pasta, salad, and fruit",
        dietaryNeeds: "Vegetarian options",
    },
    {
        id: 2,
        club: "BU Board Games Club",
        event: "Community Game Night",
        date: "2026-12-05",
        hall: "Marciano Commons",
        attendees: 20,
        food: "Sandwiches and snacks",
        dietaryNeeds: "No dietary requests listed",
    },
];

// Main wrapper for the whole page
const Container = styled.main`
    min-height: 100vh;
    padding: 50px 30px;
    max-width: 900px;
    /* "0 auto" centers the page horizontally once it reaches the max width */
    margin: 0 auto;
`;

// Big page title
const Heading = styled.h1`
    color: darkred;
    /* calc adds a fixed size to 1% of the screen width, so the title gets a little bigger on wider screens ensuring responsive design */
    font-size: calc(21px + 1vw);
    text-align: center;
    margin-bottom: 15px;
`;

const Introduction = styled.p`
    text-align: center;
    margin-bottom: 20px;
`;

// styled.form is a normal HTML form with our CSS attached
const RequestForm = styled.form`
    background-color: white;
    padding: 25px;
    /* rounded corners for the form like in the rest of the site*/
    border-radius: 12px;
    margin-bottom: 30px;
`;

// Headings for the form section and the requests list
const SectionHeading = styled.h2`
    color: darkred;
    font-size: calc(18px + 0.4vw);
    margin-bottom: 20px;
`;

// Wraps one label + input pair so each field has space below it
const Field = styled.div`
    margin-bottom: 20px;
`;

// Text label above each input
const Label = styled.label`
    /* block puts the label on its own line, above the input instead of next to it */
    display: block;
    margin-bottom: 8px;
    font-weight: bold;
`;

// Text, date and number inputs in the form
const Input = styled.input`
    width: 100%;
    padding: 12px;
    border: 1px solid lightgray;
    border-radius: 8px;
    font-size: calc(13px + 0.2vw);
    background-color: white;
    color: black;
`;

//Styled.select allows it to be a dropdown selection form for the dining halls
const Dropdown = styled.select`
    width: 100%;
    padding: 12px;
    border: 1px solid lightgray;
    border-radius: 8px;
    font-size: calc(13px + 0.2vw);
    background-color: white;
    color: black;
`;

// Button that submits the form
const SubmitButton = styled.button`
    background-color: darkred;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 20px;
    font-size: calc(13px + 0.2vw);
    cursor: pointer;
`;

// article is an HTML tag for self-contained content, here one request
// styled.article just adds CSS to it; it does not store data or add React behavior
const RequestCard = styled.article`
    background-color: white;
    padding: 25px;
    border-radius: 12px;
    margin-bottom: 20px;
`;

// Event name shown at the top of each request card
const EventHeading = styled.h3`
    color: darkred;
    font-size: calc(16px + 0.4vw);
    margin-bottom: 12px;
`;

// One line of info inside a request card
const Detail = styled.p`
    margin-bottom: 8px;
`;

// The main Requests page that gets exported and shown by the router
export default function RequestsPage() {
    // each input keeps its current value in state so we can use it when submitting
    const [club, setClub] = useState("");
    const [event, setEvent] = useState("");
    const [date, setDate] = useState("");
    const [hall, setHall] = useState("Marciano Commons"); // Marciano is the default dining hall in the dropdown
    const [attendees, setAttendees] = useState("");       // kept as text here, turned into a number when submitting
    const [food, setFood] = useState("");
    const [dietaryNeeds, setDietaryNeeds] = useState("");
    // the samples are the starting list; requests will also hold new submissions
    const [requests, setRequests] = useState(sampleRequests);

    // Runs when the form is submitted: builds the new request, adds it to the list, then clears the form
    // collect the input values into one object that matches our interface
    function addRequest() {
        const newRequest: ClubRequest = {
            // next id is one more than how many requests we have right now
            id: requests.length + 1,
            club: club,
            event: event,
            date: date,
            hall: hall,
            // even a number input gives us text, so Number turns "30" into 30
            attendees: Number(attendees),
            food: food,
            // show a default message if this optional field is empty
            dietaryNeeds: dietaryNeeds === "" ? "No dietary requests listed" : dietaryNeeds,
        };

        // ...requests copies the current list, with the new request placed at the top
        // setRequests displays the new array without changing the original samples
        setRequests([newRequest, ...requests]);

        // Clear the form so that new submissions can be made
        setClub("");
        setEvent("");
        setDate("");
        setHall("Marciano Commons");
        setAttendees("");
        setFood("");
        setDietaryNeeds("");
    }

    return (
        <Container>
            <Heading>Club & Organization Requests</Heading>
            <Introduction>Plan a meal for your club's next event.</Introduction>
            {/* e.preventDefault prevents the form's default page reload so the local state stays visible. */}
            <RequestForm onSubmit={(e) => {
                e.preventDefault();
                addRequest();
            }}>
                <SectionHeading>New dining request</SectionHeading>
                <Introduction>Complete every field except dietary needs, which is optional.</Introduction>

                {/* Every field below works the same way: value shows what is in state,
                    and onChange updates state each time the user types.
                    htmlFor on the label matches the input's id so clicking the label focuses the input */}
                <Field>
                    {/* required is a browser attribute that blocks an empty submission */}
                    <Label htmlFor="club-name">Club or organization name</Label>
                    <Input id="club-name" value={club} onChange={(e) => setClub(e.target.value)} required/>
                </Field>
                <Field>
                    <Label htmlFor="event-name">Event name</Label>
                    <Input id="event-name" value={event} onChange={(e) => setEvent(e.target.value)} required/>
                </Field>
                <Field>
                    <Label htmlFor="event-date">Event date</Label>
                    {/* type="date" makes the browser show a date picker */}
                    <Input id="event-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                </Field>
                <Field>
                    <Label htmlFor="request-hall">Dining hall</Label>
                    {/*Creates a dropdown menu with the different dining hall options*/}
                    {/* No required needed here since the dropdown always has a hall selected */}
                    <Dropdown id="request-hall" value={hall} onChange={(e) => setHall(e.target.value)}>
                        <option>Marciano Commons</option>
                        <option>Warren Towers</option>
                        <option>West Campus</option>
                        <option>Fenway Dining Hall</option>
                    </Dropdown>
                </Field>
                <Field>
                    <Label htmlFor="attendees">Number of attendees</Label>
                    {/* The minimum number of attendees is 1 and can only be whole number increments*/}
                    <Input id="attendees" type="number" min="1" step="1" value={attendees} onChange={(e) => setAttendees(e.target.value)} required />
                </Field>
                <Field>
                    <Label htmlFor="requested-food">Requested food</Label>
                    <Input id="requested-food" value={food} onChange={(e) => setFood(e.target.value)} required />
                </Field>
                <Field>
                    <Label htmlFor="dietary-needs">Dietary needs (optional)</Label>
                    {/* No required here because this field is optional and not neccessary to submit */}
                    <Input id="dietary-needs" value={dietaryNeeds} onChange={(e) => setDietaryNeeds(e.target.value)}/>
                </Field>
                {/* type="submit" makes this button trigger the form's onSubmit above */}
                <SubmitButton type="submit">Add request</SubmitButton>
            </RequestForm>

            {/* List of all requests, the samples plus any new ones */}
            <SectionHeading>Requests</SectionHeading>
            {/* Each event has a key which is the request id and is displayed using the following layout after map goes through the array */}
            {requests.map((request) => (
                // One card per request, each detail shown on a seperate line
                <RequestCard key={request.id}>
                    <EventHeading>{request.event}</EventHeading>
                    <Detail><strong>Organization:</strong> {request.club}</Detail>
                    <Detail><strong>Date:</strong> {request.date}</Detail>
                    <Detail><strong>Dining hall:</strong> {request.hall}</Detail>
                    <Detail><strong>Attendees:</strong> {request.attendees}</Detail>
                    <Detail><strong>Food:</strong> {request.food}</Detail>
                    <Detail><strong>Dietary needs:</strong> {request.dietaryNeeds}</Detail>
                </RequestCard>
            ))}
        </Container>
    );
}