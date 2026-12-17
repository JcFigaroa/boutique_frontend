import { BrowserRouter, Routes, Route }
    from "react-router-dom";

import HomePage from "./pages/HomePage";
import RoomsPage from "./pages/RoomsPage";
import RoomDetailsPage from "./pages/RoomDetailsPage";
import PropertyPage from "./pages/PropertyPage";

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

                <Route
                    path="/property"
                    element={<PropertyPage />}
                />

                {/* <Route path="*"
                    element={
                        <div className="flex min-h-screen flex-col items-center justify-center bg-[#fcf7f0] text-[#533416]">
                            <h1 className="text-4xl font-bold">Page Not Found</h1>
                            <p className="mt-4">The page you are looking for does not exist.</p>
                        </div>
                    }
                /> */}


            </Routes>

        </BrowserRouter>
    );
}

export default App;