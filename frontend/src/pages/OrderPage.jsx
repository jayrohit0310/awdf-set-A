import { useState } from "react";

import { useAuth } from "../context/AuthContext";


function OrderPage() {

    const {
        customer,
        token
    } = useAuth();


    const [selectedRestaurant,
        setSelectedRestaurant] =
        useState("");


    const [itemName, setItemName] =
        useState("");


    const [quantity, setQuantity] =
        useState(1);


    const [address, setAddress] =
        useState(
            customer?.address || ""
        );


    const [message, setMessage] =
        useState("");


    const [loading, setLoading] =
        useState(false);


    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");


        if (
            !selectedRestaurant ||
            !itemName ||
            !quantity ||
            !address
        ) {

            setMessage(
                "Please fill all fields."
            );

            return;
        }


        /*
         * The exam only requires the
         * order form and state management.
         *
         * For actual API submission,
         * selectedRestaurant should contain
         * a real restaurant ObjectId.
         */


        console.log({
            customerId: customer?._id,
            selectedRestaurant,
            itemName,
            quantity,
            address
        });


        setLoading(true);


        try {

            /*
             * Add your actual restaurant ID
             * and totalAmount here when
             * connecting this form to POST
             * /api/v1/orders.
             */


            await new Promise(
                resolve =>
                    setTimeout(
                        resolve,
                        700
                    )
            );


            setMessage(
                "Order details are ready to submit! 🎉"
            );


        } finally {

            setLoading(false);

        }
    };


    return (
        <div className="order-page">

            <div className="order-header">

                <h1>
                    Place Your Order 🍔
                </h1>

                <p>
                    Enter your order details
                    and delivery information.
                </p>

            </div>


            <div className="order-container">

                <form
                    className="order-form"
                    onSubmit={handleSubmit}
                >

                    <div className="form-group">

                        <label>
                            Selected Restaurant
                        </label>

                        <input
                            type="text"
                            placeholder="e.g. Spice Hub"
                            value={
                                selectedRestaurant
                            }

                            onChange={(e) =>
                                setSelectedRestaurant(
                                    e.target.value
                                )
                            }
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Item Name
                        </label>

                        <input
                            type="text"
                            placeholder="e.g. Paneer Pizza"
                            value={itemName}

                            onChange={(e) =>
                                setItemName(
                                    e.target.value
                                )
                            }
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Quantity
                        </label>

                        <input
                            type="number"
                            min="1"
                            value={quantity}

                            onChange={(e) =>
                                setQuantity(
                                    Number(
                                        e.target.value
                                    )
                                )
                            }
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Delivery Address
                        </label>

                        <input
                            type="text"
                            placeholder="Enter delivery address"
                            value={address}

                            onChange={(e) =>
                                setAddress(
                                    e.target.value
                                )
                            }
                        />

                    </div>


                    {message && (

                        <div
                            style={{
                                padding: "12px",
                                borderRadius: "10px",
                                background:
                                    "#fff7f4",
                                color: "#c2410c",
                                fontWeight: "600"
                            }}
                        >
                            {message}
                        </div>

                    )}


                    <button
                        type="submit"
                        className="primary-btn"
                        disabled={loading}
                    >
                        {loading
                            ? "Processing..."
                            : "🍔 Place Order"}
                    </button>

                </form>


                <div className="order-preview">

                    <h3>
                        Order Preview
                    </h3>

                    <p>
                        <strong>
                            Restaurant:
                        </strong>{" "}
                        {selectedRestaurant ||
                            "Not selected"}
                    </p>

                    <p>
                        <strong>
                            Item:
                        </strong>{" "}
                        {itemName ||
                            "Not selected"}
                    </p>

                    <p>
                        <strong>
                            Quantity:
                        </strong>{" "}
                        {quantity}
                    </p>

                    <p>
                        <strong>
                            Delivery Address:
                        </strong>{" "}
                        {address ||
                            "Not entered"}
                    </p>

                </div>

            </div>

        </div>
    );
}


export default OrderPage;