import { BrowserRouter, Routes, Route }
    from "react-router-dom";

import HomePage from "./pages/HomePage";
import RoomsPage from "./pages/RoomsPage";
import RoomDetailsPage from "./pages/RoomDetailsPage";

function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<HomePage />}
                />

                <Route
                    path="/rooms"
                    element={<RoomsPage />}
                />

                <Route path="/rooms/:id" element={<RoomDetailsPage />} />


            </Routes>

        </BrowserRouter>
    );
}

export default App;