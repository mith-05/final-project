/*
  App.tsx
  Responsible: Mithun Makam

  The root component of BU Dining Connect. It sets up the browser router,
  shows the navigation bar on every page, and decides which page to show
  based on the URL.
*/

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./extracomponents/Navbar";
import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import VotePage from "./pages/VotePage";
import RequestsPage from "./pages/RequestsPage";
import styled from "styled-components";

const AppContainer = styled.div`
    min-height: 100vh;
`;

export default function App() {
    return (
        <BrowserRouter>
            <AppContainer>
                {/* The Navbar sits outside of Routes so it shows on every page */}
                <Navbar/>

                <Routes>
                    <Route path="/" element={<HomePage/>} />

                    <Route path="/menu" element={<MenuPage/>} />

                    {/* :hallId is a dynamic part of the URL and is extracted by useParams from the url */}
                    <Route path="/menu/:hallId" element={<MenuPage />} />

                    <Route path="/vote" element={<VotePage />} />
                    <Route path="/requests" element={<RequestsPage />} />
                </Routes>
            </AppContainer>
        </BrowserRouter>
    );
}
