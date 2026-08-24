import { useState } from "react";

import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";


function HomePage() {

    const [email, setEmail] = useState("");

    const [loginLoading, setLoginLoading] =
        useState(false);

    const [loginError, setLoginError] =
        useState("");


    const {
        login,
        customer,
        logout
    } = useAuth();


    const handleLogin = async (e) => {

        e.preventDefault();

        setLoginError("");

        if (!email) {

            setLoginError(
                "Please enter your email."
            );

            return;
        }


        try {

            setLoginLoading(true);


            const response = await fetch(
                "http://localhost:5000/api/v1/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        email
                    })
                }
            );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Login failed"
                );

            }


            login(
                data.customer,
                data.token
            );


            setEmail("");

        } catch (error) {

            setLoginError(
                error.message
            );

        } finally {

            setLoginLoading(false);

        }
    };


    return (
        <div className="home-page">

            <div className="home-container">

                <div className="home-content">

                    <h1>
                        Delicious food,
                        <br />

                        <span>
                            delivered fast.
                        </span>
                    </h1>


                    <p>
                        Discover amazing restaurants,
                        explore delicious cuisines,
                        and get your favourite food
                        delivered straight to your door
                        with QuickBite.
                    </p>


                    <div className="home-buttons">

                        <Link
                            to="/restaurants"
                            className="primary-btn"
                        >
                            🍽️ Browse Restaurants
                        </Link>


                        <Link
                            to="/order"
                            className="secondary-btn"
                        >
                            🛒 Place Order
                        </Link>

                    </div>

                </div>


                <div className="login-card">

                    {customer ? (

                        <>
                            <h2>
                                Welcome back! 👋
                            </h2>

                            <p>
                                You are logged in as:
                            </p>

                            <p>
                                <strong>
                                    {customer.email}
                                </strong>
                            </p>


                            <Link
                                to="/order"
                                className="primary-btn"
                            >
                                Continue to Order
                            </Link>


                            <button
                                className="secondary-btn"
                                style={{
                                    width: "100%",
                                    marginTop: "12px"
                                }}
                                onClick={logout}
                            >
                                Logout
                            </button>

                        </>

                    ) : (

                        <>
                            <h2>
                                Customer Login
                            </h2>

                            <p>
                                Login to place and
                                manage your orders.
                            </p>


                            <form
                                className="login-form"
                                onSubmit={handleLogin}
                            >

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                />


                                {loginError && (
                                    <p
                                        style={{
                                            color: "#dc2626",
                                            fontSize: "14px"
                                        }}
                                    >
                                        {loginError}
                                    </p>
                                )}


                                <button
                                    className="primary-btn"
                                    type="submit"
                                    disabled={loginLoading}
                                >
                                    {loginLoading
                                        ? "Logging in..."
                                        : "Login"}
                                </button>

                            </form>

                        </>
                    )}

                </div>

            </div>

        </div>
    );
}


export default HomePage;