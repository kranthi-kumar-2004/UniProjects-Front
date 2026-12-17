
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    ShieldCheck,
    CheckCircle2,
    AlertCircle,
    Loader2,
    CreditCard,
    LockKeyhole
} from "lucide-react";

import api from "../services/api";

const ORDER_STORAGE_KEY = "pendingOrderId";

let razorpayScriptPromise = null;

// ==========================================
// LOAD RAZORPAY SCRIPT
// ==========================================

function loadRazorpayScript() {
    if (window.Razorpay) {
        return Promise.resolve(true);
    }

    if (razorpayScriptPromise) {
        return razorpayScriptPromise;
    }

    razorpayScriptPromise = new Promise((resolve) => {
        const script = document.createElement("script");

        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;

        script.onload = () => {
            resolve(!!window.Razorpay);
        };

        script.onerror = () => {
            razorpayScriptPromise = null;
            resolve(false);
        };

        document.body.appendChild(script);
    });

    return razorpayScriptPromise;
}

// ==========================================
// PAYMENT COMPONENT
// ==========================================

function Payment() {
    const location = useLocation();
    const navigate = useNavigate();

    const initialOrder = location.state?.order;

    const [order, setOrder] = useState(initialOrder || null);

    const [loadingOrder, setLoadingOrder] = useState(!initialOrder);
    const [openingCheckout, setOpeningCheckout] = useState(false);
    const [verifying, setVerifying] = useState(false);
    const [paymentError, setPaymentError] = useState("");

    const checkoutOpened = useRef(false);
    const verificationStarted = useRef(false);

    const orderId = order?.orderId || order?.id;

    // ==========================================
    // FORMAT PRICE
    // ==========================================

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }).format(Number(price || 0));
    };

    // ==========================================
    // LOAD ORDER
    // ==========================================

    useEffect(() => {
        let cancelled = false;

        const loadOrder = async () => {
            try {
                let currentOrder = initialOrder;

                if (currentOrder) {
                    const id =
                        currentOrder.orderId || currentOrder.id;

                    if (id) {
                        sessionStorage.setItem(
                            ORDER_STORAGE_KEY,
                            String(id)
                        );
                    }
                } else {
                    const storedId = sessionStorage.getItem(
                        ORDER_STORAGE_KEY
                    );

                    if (!storedId) {
                        throw new Error(
                            "Order information is missing. Please return to checkout."
                        );
                    }

                    const response = await api.get(
                        `/orders/${storedId}`
                    );

                    currentOrder = response.data;
                }

                if (!cancelled) {
                    setOrder(currentOrder);
                    setPaymentError("");
                }
            } catch (error) {
                console.error("Loading order failed:", error);

                if (!cancelled) {
                    setPaymentError(
                        error.response?.data?.message ||
                        error.message ||
                        "Unable to load your order."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoadingOrder(false);
                }
            }
        };

        loadOrder();

        return () => {
            cancelled = true;
        };
    }, [initialOrder]);

    // ==========================================
    // REFRESH ORDER
    // ==========================================

    const refreshOrder = useCallback(async () => {
        const id = order?.orderId || order?.id;

        if (!id) return null;

        try {
            const response = await api.get(`/orders/${id}`);

            setOrder(response.data);

            return response.data;
        } catch (error) {
            console.error("Order refresh failed:", error);
            return null;
        }
    }, [order?.orderId, order?.id]);

    // ==========================================
    // VERIFY PAYMENT
    // ==========================================

    const verifyPayment = useCallback(async (response) => {
        if (verificationStarted.current) return;

        verificationStarted.current = true;

        setVerifying(true);
        setPaymentError("");

        try {
            const verificationRequest = {
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature
            };

            console.log("Verifying Razorpay payment:", {
                orderId: verificationRequest.razorpayOrderId,
                paymentId: verificationRequest.razorpayPaymentId
            });

            const result = await api.post(
                "/orders/verify-payment",
                verificationRequest
            );

            if (result.data.status !== "PAID") {
                throw new Error(
                    "Payment verification is not complete yet."
                );
            }

            setOrder(result.data);

            sessionStorage.removeItem(ORDER_STORAGE_KEY);

            setPaymentError("");

        } catch (error) {
            console.error("Payment verification failed:", error);

            const id = order?.orderId || order?.id;

            let latestOrder = null;

            if (id) {
                try {
                    const response = await api.get(`/orders/${id}`);
                    latestOrder = response.data;
                } catch (refreshError) {
                    console.error(
                        "Unable to refresh order:",
                        refreshError
                    );
                }
            }

            if (latestOrder?.status === "PAID") {
                setOrder(latestOrder);
                sessionStorage.removeItem(ORDER_STORAGE_KEY);
                setPaymentError("");
            } else {
                setPaymentError(
                    error.response?.data?.message ||
                    error.message ||
                    "Payment verification failed. Contact support if money was deducted."
                );
            }

        } finally {
            setVerifying(false);
            verificationStarted.current = false;
            checkoutOpened.current = false;
        }
    }, [order?.orderId, order?.id]);

    // ==========================================
    // OPEN RAZORPAY CHECKOUT
    // ==========================================

    const openRazorpayCheckout = useCallback(async () => {

        if (
            !order ||
            openingCheckout ||
            checkoutOpened.current ||
            verifying
        ) {
            return;
        }

        if (order.status !== "PENDING") {
            return;
        }

        const payment = order.payment;

        // IMPORTANT:
        // Always use the Key ID returned by Spring Boot.
        // Do not use an old VITE_RAZORPAY_KEY_ID.

        const keyId = payment?.razorpayKeyId;

        const razorpayOrderId = payment?.razorpayOrderId;

        if (!keyId || !razorpayOrderId) {
            setPaymentError(
                "Razorpay credentials or order ID are missing. Please contact support."
            );

            return;
        }

        if (!keyId.startsWith("rzp_test_") &&
            !keyId.startsWith("rzp_live_")) {

            setPaymentError("Invalid Razorpay Key ID.");

            return;
        }

        if (!razorpayOrderId.startsWith("order_")) {
            setPaymentError("Invalid Razorpay Order ID.");

            return;
        }

        const amount = Math.round(
            Number(order.totalAmount) * 100
        );

        if (
            !Number.isSafeInteger(amount) ||
            amount <= 0
        ) {
            setPaymentError("Invalid payment amount.");

            return;
        }

        const currency = order.currency || "INR";

        if (currency !== "INR") {
            setPaymentError("Unsupported payment currency.");

            return;
        }

        setOpeningCheckout(true);
        setPaymentError("");

        try {
            // Load Razorpay SDK

            const loaded = await loadRazorpayScript();

            if (!loaded) {
                throw new Error(
                    "Unable to load Razorpay Checkout."
                );
            }

            // DEBUG INFORMATION

            console.log("========== RAZORPAY DEBUG ==========");

            console.log("Key ID:", keyId);

            console.log("Razorpay Order ID:", razorpayOrderId);

            console.log("Amount in Paise:", amount);

            console.log("Currency:", currency);

            console.log("Internal Order ID:", orderId);

            console.log("Order Number:", order.orderNumber);

            console.log("====================================");

            // RAZORPAY OPTIONS

            const options = {
                key: keyId,

                amount: amount,

                currency: currency,

                name: "UniProjects",

                description: `Payment for order ${order.orderNumber}`,

                image: "/logo.png",

                order_id: razorpayOrderId,

                handler: async (response) => {
                    console.log(
                        "Razorpay payment response received."
                    );

                    await verifyPayment(response);
                },

                modal: {
                    ondismiss: async () => {
                        checkoutOpened.current = false;

                        if (!verificationStarted.current) {
                            await refreshOrder();
                        }
                    }
                },

                theme: {
                    color: "#54218A"
                }
            };

            // INITIALIZE CHECKOUT

            const razorpay = new window.Razorpay(options);

            // PAYMENT FAILURE

            razorpay.on("payment.failed", (response) => {
                console.error(
                    "Razorpay payment failed:",
                    response.error
                );

                checkoutOpened.current = false;

                setPaymentError(
                    response.error?.description ||
                    "Payment failed. Please try again."
                );

                refreshOrder();
            });

            checkoutOpened.current = true;

            razorpay.open();

        } catch (error) {
            console.error(
                "Razorpay checkout initialization failed:",
                error
            );

            setPaymentError(
                error.message ||
                "Unable to open Razorpay Checkout."
            );

            checkoutOpened.current = false;

        } finally {
            setOpeningCheckout(false);
        }

    }, [
        order,
        orderId,
        openingCheckout,
        verifying,
        verifyPayment,
        refreshOrder
    ]);

    // ==========================================
    // AUTO OPEN CHECKOUT
    // ==========================================

    useEffect(() => {
        if (
            order?.status === "PENDING" &&
            order?.payment?.razorpayOrderId &&
            !checkoutOpened.current &&
            !verifying &&
            !loadingOrder
        ) {
            openRazorpayCheckout();
        }

    }, [
        order,
        verifying,
        loadingOrder,
        openRazorpayCheckout
    ]);

    // ==========================================
    // POLL ORDER STATUS
    // ==========================================

    useEffect(() => {
        if (
            !orderId ||
            order?.status !== "PENDING" ||
            verifying
        ) {
            return;
        }

        const interval = setInterval(async () => {
            try {
                const response = await api.get(
                    `/orders/${orderId}`
                );

                setOrder(response.data);

                if (response.data.status === "PAID") {
                    sessionStorage.removeItem(
                        ORDER_STORAGE_KEY
                    );
                }

            } catch (error) {
                console.error(
                    "Order polling failed:",
                    error
                );
            }

        }, 5000);

        return () => clearInterval(interval);

    }, [
        orderId,
        order?.status,
        verifying
    ]);

    // ==========================================
    // LOADING SCREEN
    // ==========================================

    if (loadingOrder) {
        return (
            <div className="min-h-screen bg-[#FFF4FA] flex flex-col items-center justify-center">

                <Loader2
                    className="animate-spin text-[#54218A]"
                    size={40}
                />

                <p className="mt-4 text-gray-500">
                    Loading your order...
                </p>

            </div>
        );
    }

    // ==========================================
    // ORDER NOT FOUND
    // ==========================================

    if (!order) {
        return (
            <div className="min-h-screen bg-[#FFF4FA] flex items-center justify-center px-4">

                <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-lg">

                    <AlertCircle
                        size={45}
                        className="mx-auto text-red-500"
                    />

                    <h2 className="text-xl font-bold mt-4">
                        Unable to Load Order
                    </h2>

                    <p className="text-sm text-gray-500 mt-3">
                        {paymentError}
                    </p>

                    <button
                        onClick={() => navigate("/checkout")}
                        className="mt-6 w-full bg-[#54218A] text-white py-3 rounded-xl font-semibold"
                    >
                        Return to Checkout
                    </button>

                </div>

            </div>
        );
    }

    // ==========================================
    // ORDER STATUS
    // ==========================================

    const isPaid = order.status === "PAID";

    const isFailed =
        order.status === "FAILED" ||
        order.status === "CANCELLED";

    const isExpired = order.status === "EXPIRED";

    // ==========================================
    // MAIN UI
    // ==========================================

    return (
        <div className="min-h-screen bg-[#FFF4FA] flex items-center justify-center px-4 py-8">

            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-6 sm:p-8">

                {/* HEADER */}

                <div className="text-center">

                    <div
                        className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
                            isPaid
                                ? "bg-green-100"
                                : "bg-purple-100"
                        }`}
                    >

                        {isPaid ? (
                            <CheckCircle2
                                className="text-green-600"
                                size={34}
                            />
                        ) : (
                            <ShieldCheck
                                className="text-[#54218A]"
                                size={34}
                            />
                        )}

                    </div>

                    <h1 className="text-2xl font-bold text-[#241735]">

                        {isPaid
                            ? "Payment Successful!"
                            : verifying
                                ? "Verifying Payment"
                                : isFailed
                                    ? "Payment Failed"
                                    : isExpired
                                        ? "Payment Session Expired"
                                        : "Confirm Your Payment"
                        }

                    </h1>

                    <p className="text-sm text-gray-500 mt-2">

                        {isPaid
                            ? "Your payment has been successfully verified."
                            : verifying
                                ? "Please wait while we securely verify your transaction."
                                : "Secure payment powered by Razorpay."
                        }

                    </p>

                    <p className="text-xs text-gray-400 mt-3">
                        Order ID: {order.orderNumber}
                    </p>

                </div>

                {/* TOTAL AMOUNT */}

                <div className="text-center mt-8">

                    <p className="text-sm text-gray-400">
                        Total Amount
                    </p>

                    <h2 className="text-4xl font-bold text-[#241735] mt-2">
                        {formatPrice(order.totalAmount)}
                    </h2>

                </div>

                {/* VERIFYING */}

                {verifying && (
                    <div className="mt-8 bg-purple-50 border border-purple-100 rounded-2xl p-6 text-center">

                        <Loader2
                            className="animate-spin text-[#54218A] mx-auto mb-4"
                            size={42}
                        />

                        <h3 className="font-bold text-[#54218A] text-lg">
                            Payment Verification in Progress
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Please do not close this page.
                            We are confirming your payment with Razorpay.
                        </p>

                    </div>
                )}

                {/* SUCCESS */}

                {isPaid && (
                    <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-6 text-center">

                        <CheckCircle2
                            className="text-green-600 mx-auto mb-3"
                            size={48}
                        />

                        <h3 className="text-xl font-bold text-green-700">
                            Payment Successful!
                        </h3>

                        <p className="text-sm text-green-600 mt-2">
                            Your payment has been verified and your order is confirmed.
                        </p>

                        <div className="mt-5 bg-white rounded-xl p-4">

                            <p className="text-xs text-gray-400">
                                Order Number
                            </p>

                            <p className="font-bold text-[#241735] mt-1">
                                {order.orderNumber}
                            </p>

                        </div>

                    </div>
                )}

                {/* PAYMENT BUTTON */}

                {!isPaid && !isFailed && !isExpired && !verifying && (
                    <div className="mt-8">

                        <div className="bg-purple-50 border border-purple-100 rounded-2xl p-5 text-center">

                            <CreditCard
                                className="text-[#54218A] mx-auto mb-3"
                                size={35}
                            />

                            <h3 className="font-bold text-[#241735]">
                                Razorpay Secure Checkout
                            </h3>

                            <p className="text-sm text-gray-500 mt-2">
                                Pay using UPI, credit cards, debit cards,
                                net banking and other supported methods.
                            </p>

                        </div>

                        <button
                            onClick={openRazorpayCheckout}
                            disabled={openingCheckout}
                            className="w-full mt-5 bg-[#54218A] hover:bg-[#7135AD] disabled:opacity-60 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
                        >

                            {openingCheckout ? (
                                <>
                                    <Loader2
                                        size={20}
                                        className="animate-spin"
                                    />

                                    Opening Checkout...
                                </>
                            ) : (
                                <>
                                    <CreditCard size={20} />

                                    Pay {formatPrice(order.totalAmount)}
                                </>
                            )}

                        </button>

                    </div>
                )}

                {/* FAILED OR EXPIRED */}

                {(isFailed || isExpired) && (
                    <div className="mt-8 bg-red-50 border border-red-200 rounded-2xl p-5 text-center">

                        <AlertCircle
                            className="text-red-600 mx-auto mb-3"
                            size={40}
                        />

                        <p className="text-sm text-red-600">
                            Please contact UniProjects support for assistance.
                        </p>

                    </div>
                )}

                {/* ERROR MESSAGE */}

                {paymentError && !isPaid && (
                    <div className="mt-5 bg-red-50 border border-red-200 rounded-xl p-4">

                        <div className="flex items-center gap-2 text-red-700 font-semibold text-sm">

                            <AlertCircle size={18} />

                            Payment Information

                        </div>

                        <p className="text-sm text-red-600 mt-2">
                            {paymentError}
                        </p>

                    </div>
                )}

                {/* SECURITY MESSAGE */}

                {!isPaid && (
                    <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">

                        <LockKeyhole size={15} />

                        Secure payment verification by UniProjects.

                    </div>
                )}

                {/* VIEW ORDERS */}

                {isPaid && (
                    <button
                        onClick={() =>
                            navigate("/my-orders", {
                                replace: true
                            })
                        }
                        className="w-full mt-6 bg-[#54218A] hover:bg-[#7135AD] text-white py-4 rounded-xl font-semibold transition"
                    >
                        View My Orders
                    </button>
                )}

                <p className="text-center text-xs text-gray-400 mt-7">
                    UniProjects · Secure Payment
                </p>

            </div>

        </div>
    );
}

export default Payment;
