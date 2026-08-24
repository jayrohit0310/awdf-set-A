function RestaurantCard({
    name,
    cuisine,
    rating,
    isOpen
}) {
    return (
        <div className="restaurant-card">

            <div className="restaurant-card-icon">
                🍽️
            </div>

            <h3>
                {name}
            </h3>

            <p>
                Cuisine: {cuisine}
            </p>

            <p className="rating">
                ⭐ {rating || "N/A"}
            </p>

            <span
                className={
                    isOpen
                        ? "status open"
                        : "status closed"
                }
            >
                {isOpen
                    ? "Open Now"
                    : "Closed"}
            </span>

        </div>
    );
}

export default RestaurantCard;