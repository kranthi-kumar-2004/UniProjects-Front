import { useEffect, useState } from "react";
import { Package, CalendarDays, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";

function MyOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchOrders = async () => {

            try {

                const response = await api.get("/orders");

                setOrders(response.data);

            } catch (err) {

                setError(
                    err.response?.data?.message ||
                    "Unable to load orders. Please try again."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchOrders();

    }, []);

    const formatPrice = (price) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
        }).format(Number(price || 0));

    const statusStyle = (status) => {

        switch (status) {

            case "PAID":
            case "COMPLETED":
                return "bg-green-100 text-green-700";

            case "PENDING":
                return "bg-yellow-100 text-yellow-700";

            case "FAILED":
            case "CANCELLED":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    if (loading) {

        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading orders...
            </div>
        );

    }

    return (

        <div className="min-h-screen bg-[#FFF4FA] px-4 py-12">

            <div className="max-w-5xl mx-auto">

                {/* Heading */}

                <div className="mb-10">

                    <p className="text-purple-700 font-semibold text-sm">
                        PURCHASE HISTORY
                    </p>

                    <h1 className="text-3xl sm:text-4xl font-bold text-[#241735] mt-2">
                        My Orders
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Track your projects and payment history.
                    </p>

                </div>

                {/* Error */}

                {error ? (

                    <div className="bg-white rounded-2xl p-10 text-center">

                        <Package
                            size={45}
                            className="mx-auto text-purple-600 mb-4"
                        />

                        <p className="text-gray-600">
                            {error}
                        </p>

                    </div>

                ) : orders.length === 0 ? (

                    /* Empty Orders */

                    <div className="bg-white rounded-2xl p-12 text-center">

                        <Package
                            size={48}
                            className="mx-auto text-purple-600 mb-5"
                        />

                        <h2 className="text-xl font-bold">
                            No orders yet
                        </h2>

                        <p className="text-gray-500 mt-2 mb-6">
                            Your purchased projects will appear here.
                        </p>

                        <Link
                            to="/projects"
                            className="inline-flex items-center gap-2 bg-[#54218A] text-white px-6 py-3 rounded-xl"
                        >
                            Explore Projects
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                ) : (

                    /* Orders List */

                    <div className="space-y-5">

                        {orders.map((order) => (

                            <div
                                key={order.id}
                                className="bg-white rounded-2xl p-6 shadow-sm"
                            >

                                {/* Order Header */}

                                <div className="flex flex-col sm:flex-row justify-between gap-4">

                                    <div>

                                        <p className="text-xs text-gray-400">
                                            ORDER NUMBER
                                        </p>

                                        <h3 className="font-bold text-lg mt-1">
                                            {order.orderNumber}
                                        </h3>

                                        <p className="flex items-center gap-2 text-sm text-gray-500 mt-2">

                                            <CalendarDays size={16} />

                                            {new Date(
                                                order.createdAt
                                            ).toLocaleDateString("en-IN")}

                                        </p>

                                    </div>

                                    {/* Order Status */}

                                    <div>

                                        <span
                                            className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${statusStyle(order.status)}`}
                                        >
                                            {order.status}
                                        </span>

                                    </div>

                                </div>

                                <div className="border-t my-5" />

                                {/* Order Items */}

                                <div className="space-y-3">

                                    {order.items?.map((item, index) => (

                                        <div
                                            key={index}
                                            className="flex justify-between items-center text-sm gap-4"
                                        >

                                            <div>

                                                <p className="text-gray-700 font-medium">
                                                    {item.projectTitle}
                                                </p>

                                                <p className="text-gray-400 text-xs mt-1">
                                                    Quantity: {item.quantity}
                                                </p>

                                            </div>

                                            <span className="font-semibold whitespace-nowrap">
                                                {formatPrice(item.itemTotal)}
                                            </span>

                                        </div>

                                    ))}

                                </div>

                                <div className="border-t my-5" />

                                {/* Order Total */}

                                <div className="flex justify-between items-center">

                                    <span className="font-semibold">
                                        Order Total
                                    </span>

                                    <span className="text-xl font-bold text-purple-700">
                                        {formatPrice(order.totalAmount)}
                                    </span>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );

}

export default MyOrders;