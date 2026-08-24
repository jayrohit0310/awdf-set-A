function AdminPanel() {

    return (
        <div className="admin-page">

            <div className="admin-header">

                <h1>
                    Admin Dashboard
                </h1>

                <p>
                    Monitor QuickBite platform
                    activity and performance.
                </p>

            </div>


            <div className="admin-grid">

                <div className="admin-card">

                    <div className="admin-card-icon">
                        🍽️
                    </div>

                    <h3>
                        Total Restaurants
                    </h3>

                    <strong>
                        24
                    </strong>

                </div>


                <div className="admin-card">

                    <div className="admin-card-icon">
                        📦
                    </div>

                    <h3>
                        Total Orders
                    </h3>

                    <strong>
                        156
                    </strong>

                </div>


                <div className="admin-card">

                    <div className="admin-card-icon">
                        👥
                    </div>

                    <h3>
                        Active Customers
                    </h3>

                    <strong>
                        89
                    </strong>

                </div>

            </div>

        </div>
    );
}


export default AdminPanel;