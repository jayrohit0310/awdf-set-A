import {
    useEffect,
    useState
} from "react";

import RestaurantCard
    from "../components/RestaurantCard";


function RestaurantsPage() {

    const [restaurants, setRestaurants] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [search, setSearch] =
        useState("");


    useEffect(() => {

        const fetchRestaurants =
            async () => {

                try {

                    setLoading(true);

                    setError("");


                    const response =
                        await fetch(
                            "http://localhost:5000/api/v1/restaurants"
                        );


                    if (!response.ok) {

                        throw new Error(
                            "Failed to fetch restaurants"
                        );

                    }


                    const result =
                        await response.json();


                    setRestaurants(
                        result.data || []
                    );

                } catch (error) {

                    setError(
                        error.message
                    );

                } finally {

                    setLoading(false);

                }
            };


        fetchRestaurants();

    }, []);


    const filteredRestaurants =
        restaurants.filter(
            (restaurant) => {

                const searchText =
                    search.toLowerCase();


                return (
                    restaurant.name
                        .toLowerCase()
                        .includes(searchText) ||

                    restaurant.cuisine
                        .toLowerCase()
                        .includes(searchText)
                );

            }
        );


    if (loading) {

        return (
            <div className="loading">
                🍽️ Loading restaurants...
            </div>
        );

    }


    if (error) {

        return (
            <div className="error">
                ❌ Error: {error}
            </div>
        );

    }


    return (
        <div className="restaurants-page">

            <div className="restaurants-header">

                <h1>
                    Discover Restaurants
                </h1>

                <p>
                    Find your favourite food
                    from the best restaurants.
                </p>

            </div>


            <div className="search-container">

                <span className="search-icon">
                    🔍
                </span>

                <input
                    className="search-box"
                    type="text"
                    placeholder="Search by restaurant or cuisine..."
                    value={search}
                    onChange={(e) =>
                        setSearch(
                            e.target.value
                        )
                    }
                />

            </div>


            <div className="restaurant-grid">

                {filteredRestaurants.length > 0 ? (

                    filteredRestaurants.map(
                        (restaurant) => (

                            <RestaurantCard
                                key={
                                    restaurant._id
                                }

                                name={
                                    restaurant.name
                                }

                                cuisine={
                                    restaurant.cuisine
                                }

                                rating={
                                    restaurant.rating
                                }

                                isOpen={
                                    restaurant.isOpen
                                }
                            />

                        )
                    )

                ) : (

                    <div className="empty-state">

                        <h3>
                            No restaurants found
                        </h3>

                        <p>
                            Try searching for
                            another restaurant
                            or cuisine.
                        </p>

                    </div>

                )}

            </div>

        </div>
    );
}


export default RestaurantsPage;