/*
  Navbar.tsx
  Written by:Arhaan Gulati
*/

import { Link } from "react-router-dom";
import styled from "styled-components";

// Nav is a styled HTML nav element. The classes below style the logo and links inside it.
const Nav = styled.nav`
    background-color: darkred;
    padding: 20px calc(1px + 0.2vw);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: calc(1px + 0.5vw);

    /* This class belongs to the website name, which also links back home. */
    .nav-logo {
        color: white;
        font-size: calc(15px + 0.5vw);
        font-weight: bold;
    }

    /* This div holds all four page links. */
    .nav-links {
        /* Arrange the links in a row and line them up vertically. */
        display: flex;
        align-items: center;
    }

    /* Every page link gets this class. */
   
    .nav-link {
        color: white;
        font-size: calc(10px + 0.5vw);
        padding: 0 5px;
    }

    /* All links except Home also get this class, adding a white line on the left. */
    .nav-divider {
        border-left: 2px solid white;
    }

    /* responsive design when smaller than 750 px */
    @media (max-width: 750px) {
        .nav-logo {
            font-size: calc(3px + 2vw);
        }

    }
`;

// Keeping the links in an array means we only write the <Link> once
// and map() over the list, instead of repeating the same code for each page.
const pages = [
    { name: "Home", path: "/" },
    { name: "Weekly Menu", path: "/menu/marciano" },
    { name: "Vote", path: "/vote" },
    { name: "Club Requests", path: "/requests" },
];

export default function Navbar() {
    return (
        <Nav>
            {/* Clicking the website name takes us to the home page. */}
            <Link className="nav-logo" to="/">BU Dining Connect</Link>

            <div className="nav-links">
                {/* Make one link for each object. key identifies it to React, and to gives its destination. */}
                {/* Home has no divider; the other links get both CSS classes. */}
                {pages.map((page) => (
                    <Link
                        key={page.path}
                        to={page.path}
                        className={page.path === "/" ? "nav-link" : "nav-link nav-divider"}
                    >
                        {page.name}
                    </Link>
                ))}
            </div>
        </Nav>
    );
}
