import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import {
    lazy,
    Suspense
} from "react";


import Navbar
    from "./components/Navbar";

import ProtectedRoute
    from "./components/ProtectedRoute";


import HomePage
    from "./pages/HomePage";

import RestaurantsPage
    from "./pages/RestaurantsPage";

import OrderPage
    from "./pages/OrderPage";


const AdminPanel = lazy(
    () => import("./pages/AdminPanel")
);


function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                {/* HOME */}

                <Route
                    path="/"
                    element={
                        <HomePage />
                    }
                />


                {/* RESTAURANTS */}

                <Route
                    path="/restaurants"
                    element={
                        <RestaurantsPage />
                    }
                />


                {/* PROTECTED ORDER */}

                <Route
                    path="/order"
                    element={

                        <ProtectedRoute>

                            <OrderPage />

                        </ProtectedRoute>

                    }
                />


                {/* LAZY ADMIN */}

                <Route
                    path="/admin"
                    element={

                        <Suspense
                            fallback={
                                <div className="loading">
                                    Loading Admin Panel...
                                </div>
                            }
                        >

                            <AdminPanel />

                        </Suspense>

                    }
                />

            </Routes>

        </BrowserRouter>

    );
}


export default App;