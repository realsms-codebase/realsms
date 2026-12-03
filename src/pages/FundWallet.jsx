// // import React, { useState, useEffect  } from "react";
// // import axios from "axios";
// // import { FiArrowRight } from "react-icons/fi";

// // import flutterwaveLogo from "../assets/flutterwave.png";
// // import korapayLogo from "../assets/korapay.png";

// // import "../styles/fundwallet.css";

// // const API_URL = process.env.REACT_APP_API_URL;

// // const quickAmounts = [1000, 5000, 10000, 50000];

// // const FundWallet = () => {
// //     const [amount, setAmount] = useState(5000);
// //     const [payment, setPayment] = useState("flutterwave");
// //     const [loading, setLoading] = useState(false);

// //     useEffect(() => {
// //         document.title = "Fund Wallet - RealSMS";
// //     }, []);

// // const handlePayment = async () => {
// //     try {
// //         if (!amount || Number(amount) < 1000) {
// //             return alert("Minimum funding amount is ₦1,000");
// //         }

// //         setLoading(true);

// //         const token = localStorage.getItem("token");

// //         let endpoint = "";

// //         if (payment === "flutterwave") {
// //             endpoint = "/api/flutterwave/init";
// //         }

// //         if (payment === "korapay") {
// //             endpoint = "/api/korapay/init";
// //         }

// //         const response = await axios.post(
// //             `${API_URL}${endpoint}`,
// //             {
// //                 amount: Number(amount)
// //             },
// //             {
// //                 headers: {
// //                     Authorization: `Bearer ${token}`
// //                 }
// //             }
// //         );

// //         console.log("Payment Response:", response.data);

// //         // Match your current backend controllers
// //         let checkoutUrl = "";

// //         if (payment === "flutterwave") {
// //             checkoutUrl = response.data.paymentUrl;
// //         }

// //         if (payment === "korapay") {
// //             checkoutUrl = response.data.checkout_url;
// //         }

// //         if (!checkoutUrl) {
// //             throw new Error("Checkout URL missing");
// //         }

// //         window.location.href = checkoutUrl;

// //     } catch (err) {
// //         console.log(err);

// //         alert(
// //             err?.response?.data?.message ||
// //             "Payment initialization failed"
// //         );
// //     } finally {
// //         setLoading(false);
// //     }
// // };

// //     const disabledGateways = {
// //     flutterwave: false,
// //     korapay: true,
// // };
   
    
// //     return (
// //         <div className="fund-page">

// //             <div className="fund-wallet-header">
// //                 <h1>Fund Wallet</h1>

// //                 <p>
// //                     Top up your wallet instantly using a payment method of your choice.
// //                 </p>
// //             </div>

// //             <div className="fund-grid">
// //                 <div>

// //                     <div className="fund-card">

// //                         <h3 className="section-heading">
// //                             Instant Top-Up
// //                         </h3>

// //                         <div className="step-title">
// //                             <span>1</span>
// //                             Enter Amount
// //                         </div>

// //                         <div className="amount-box">
// //                             <span>₦</span>

// //                             <input
// //                                 type="number"
// //                                 value={amount}
// //                                 placeholder="Enter amount"
// //                                 onChange={(e) =>
// //                                     setAmount(e.target.value)
// //                                 }
// //                             />
// //                         </div>

// //                         <div className="quick-amounts">
// //                             {quickAmounts.map((amt) => (
// //                                 <button
// //                                     key={amt}
// //                                     type="button"
// //                                     className={
// //                                         Number(amount) === amt
// //                                             ? "amount-btn active"
// //                                             : "amount-btn"
// //                                     }
// //                                     onClick={() => setAmount(amt)}
// //                                 >
// //                                     ₦{amt.toLocaleString()}
// //                                 </button>
// //                             ))}
// //                         </div>

// //                         <p className="limit">
// //                             Min: ₦1,000 • Max: ₦500,000
// //                         </p>

// //                         <hr />

// //                         <div className="step-title">
// //                             <span>2</span>
// //                             Select Payment Method
// //                         </div>

// //                         {/* Flutterwave */}

// //                         {/* <div
// //                             className={`payment-item ${
// //                                 payment === "flutterwave"
// //                                     ? "selected"
// //                                     : ""
// //                             }`}
// //                             onClick={() =>
// //                                 setPayment("flutterwave")
// //                             }
// //                         >
// //                             <div className="payment-left">

// //                                 <img
// //                                     src={flutterwaveLogo}
// //                                     alt="Flutterwave"
// //                                     className="payment-logo"
// //                                 />

// //                                 <div>
// //                                     <h4>Flutterwave</h4>

// //                                     <small>
// //                                         Cards • Bank Transfer • USSD
// //                                     </small>
// //                                 </div>

// //                             </div>

// //                             <input
// //                                 type="radio"
// //                                 checked={
// //                                     payment === "flutterwave"
// //                                 }
// //                                 readOnly
// //                             />
// //                         </div> */}

// //                         {/* Flutterwave */}

// // <div
// //     className={`payment-item ${
// //         payment === "flutterwave" ? "selected" : ""
// //     } ${disabledGateways.flutterwave ? "disabled" : ""}`}
// //     onClick={() => {
// //         if (!disabledGateways.flutterwave) {
// //             setPayment("flutterwave");
// //         }
// //     }}
// // >
// //     <div className="payment-left">

// //         <img
// //             src={flutterwaveLogo}
// //             alt="Flutterwave"
// //             className="payment-logo"
// //         />

// //         <div>
// //             <h4>
// //                 Flutterwave
// //                 {disabledGateways.flutterwave && (
// //                     <span className="gateway-status">
// //                         Temporarily unavailable
// //                     </span>
// //                 )}
// //             </h4>

// //             <small>
// //                 Cards • Bank Transfer • USSD
// //             </small>
// //         </div>

// //     </div>

// //     <input
// //         type="radio"
// //         checked={payment === "flutterwave"}
// //         readOnly
// //         disabled={disabledGateways.flutterwave}
// //     />
// // </div>

// //                         {/* Korapay */}

// //                         {/* <div
// //                             className={`payment-item ${
// //                                 payment === "korapay"
// //                                     ? "selected"
// //                                     : ""
// //                             }`}
// //                             onClick={() =>
// //                                 setPayment("korapay")
// //                             }
// //                         >
// //                             <div className="payment-left">

// //                                 <img
// //                                     src={korapayLogo}
// //                                     alt="Korapay"
// //                                     className="payment-logo"
// //                                 />

// //                                 <div>
// //                                     <h4>Korapay</h4>

// //                                     <small>
// //                                         Cards • Bank Transfer
// //                                     </small>
// //                                 </div>

// //                             </div>

// //                             <input
// //                                 type="radio"
// //                                 checked={payment === "korapay"}
// //                                 readOnly
// //                             />
// //                         </div> */}

// //                         {/* Korapay */}

// // <div
// //     className={`payment-item ${
// //         payment === "korapay" ? "selected" : ""
// //     } ${disabledGateways.korapay ? "disabled" : ""}`}
// //     onClick={() => {
// //         if (!disabledGateways.korapay) {
// //             setPayment("korapay");
// //         }
// //     }}
// // >
// //     <div className="payment-left">

// //         <img
// //             src={korapayLogo}
// //             alt="Korapay"
// //             className="payment-logo"
// //         />

// //         <div>
// //             <h4>
// //                 Korapay
// //                 {disabledGateways.korapay && (
// //                     <span className="gateway-status">
// //                         Temporarily unavailable
// //                     </span>
// //                 )}
// //             </h4>

// //             <small>
// //                 Cards • Bank Transfer
// //             </small>
// //         </div>

// //     </div>

// //     <input
// //         type="radio"
// //         checked={payment === "korapay"}
// //         readOnly
// //         disabled={disabledGateways.korapay}
// //     />
// // </div>

// //                         <hr />

// //                         <div className="step-title">
// //                             <span>3</span>
// //                             Top-Up Summary
// //                         </div>

// //                         <div className="summary-box">

// //                             <div className="summary-row">
// //                                 <span>Amount</span>

// //                                 <strong>
// //                                     ₦{Number(
// //                                         amount
// //                                     ).toLocaleString()}
// //                                 </strong>
// //                             </div>

// //                             <div className="summary-row">
// //                                 <span>
// //                                     Processing Fee
// //                                 </span>

// //                                 <strong>₦0</strong>
// //                             </div>

// //                             <hr />

// //                             <div className="summary-row total">

// //                                 <span>
// //                                     You will receive
// //                                 </span>

// //                                 <h2>
// //                                     ₦{Number(
// //                                         amount
// //                                     ).toLocaleString()}
// //                                 </h2>

// //                             </div>

// //                         </div>

// //                        <button
// //     className="payment-btn"
// //     onClick={handlePayment}
// //     disabled={loading}
// // >
// //     {loading
// //         ? "Redirecting..."
// //         : "Continue To Payment"}

// //     <FiArrowRight />
// // </button>

// //                     </div>

// //                 </div>
// //             </div>

// //         </div>
// //     );
// // };

// // export default FundWallet;


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { FiArrowRight } from "react-icons/fi";

// import flutterwaveLogo from "../assets/flutterwave.png";
// import korapayLogo from "../assets/korapay.png";
// import USDTLogo from "../assets/usdt-logo.png";

// import "../styles/fundwallet.css";

// const API_URL = process.env.REACT_APP_API_URL;

// const quickAmounts = [1000, 5000, 10000, 50000];

// const FundWallet = () => {
//     const [amount, setAmount] = useState(5000);
//     const [payment, setPayment] = useState("flutterwave");
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         document.title = "Fund Wallet - RealSMS";
//     }, []);

//     const disabledGateways = {
//         flutterwave: false,
//         korapay: true,
//         nowpayments: false,
//     };

//     const handlePayment = async () => {
//         try {
//             if (!amount || Number(amount) < 1000) {
//                 return alert("Minimum funding amount is ₦1,000");
//             }

//             if (Number(amount) > 500000) {
//                 return alert("Maximum funding amount is ₦500,000");
//             }

//             setLoading(true);

//             const token = localStorage.getItem("token");

//             const endpoints = {
//                 flutterwave: "/api/flutterwave/init",
//                 korapay: "/api/korapay/init",
//                 nowpayments: "/api/nowpayments/init",
//             };

//             const endpoint = endpoints[payment];

//             if (!endpoint) {
//                 throw new Error("Invalid payment method selected");
//             }

//             const response = await axios.post(
//                 `${API_URL}${endpoint}`,
//                 {
//                     amount: Number(amount),
//                 },
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );

//             console.log("Payment Response:", response.data);

//             let checkoutUrl = "";

//             if (payment === "flutterwave") {
//                 checkoutUrl = response.data.paymentUrl;
//             }

//             if (payment === "korapay") {
//                 checkoutUrl = response.data.checkout_url;
//             }

//             if (payment === "nowpayments") {
//                 checkoutUrl =
//                     response.data.invoice_url ||
//                     response.data.paymentUrl;
//             }

//             if (!checkoutUrl) {
//                 throw new Error("Checkout URL missing");
//             }

//             window.location.href = checkoutUrl;

//         } catch (err) {
//             console.log("Payment Error:", err);

//             alert(
//                 err?.response?.data?.message ||
//                 err.message ||
//                 "Payment initialization failed"
//             );

//             setLoading(false);
//         }
//     };

//     return (
//         <div className="fund-page">

//             <div className="fund-wallet-header">
//                 <h1>Fund Wallet</h1>

//                 <p>
//                     Top up your wallet instantly using a payment
//                     method of your choice.
//                 </p>
//             </div>

//             <div className="fund-grid">
//                 <div>

//                     <div className="fund-card">

//                         <h3 className="section-heading">
//                             Instant Top-Up
//                         </h3>

//                         {/* STEP 1 */}

//                         <div className="step-title">
//                             <span>1</span>
//                             Enter Amount
//                         </div>

//                         <div className="amount-box">
//                             <span>₦</span>

//                             <input
//                                 type="number"
//                                 value={amount}
//                                 placeholder="Enter amount"
//                                 onChange={(e) =>
//                                     setAmount(e.target.value)
//                                 }
//                             />
//                         </div>

//                         <div className="quick-amounts">
//                             {quickAmounts.map((amt) => (
//                                 <button
//                                     key={amt}
//                                     type="button"
//                                     className={
//                                         Number(amount) === amt
//                                             ? "amount-btn active"
//                                             : "amount-btn"
//                                     }
//                                     onClick={() => setAmount(amt)}
//                                 >
//                                     ₦{amt.toLocaleString()}
//                                 </button>
//                             ))}
//                         </div>

//                         <p className="limit">
//                             Min: ₦1,000 • Max: ₦500,000
//                         </p>

//                         <hr />

//                         {/* STEP 2 */}

//                         <div className="step-title">
//                             <span>2</span>
//                             Select Payment Method
//                         </div>

//                         {/* FLUTTERWAVE */}

//                         <div
//                             className={`payment-item ${
//                                 payment === "flutterwave" ? "selected" : ""
//                             }`}
//                             onClick={() => {
//                                 if (!disabledGateways.flutterwave) {
//                                     setPayment("flutterwave");
//                                 }
//                             }}
//                         >
//                             <div className="payment-left">

//                                 <img
//                                     src={flutterwaveLogo}
//                                     alt="Flutterwave"
//                                     className="payment-logo"
//                                 />

//                                 <div>
//                                     <h4>Flutterwave</h4>

//                                     <small>
//                                         Cards • Bank Transfer • USSD
//                                     </small>
//                                 </div>

//                             </div>

//                             <input
//                                 type="radio"
//                                 checked={payment === "flutterwave"}
//                                 readOnly
//                             />
//                         </div>

//                         {/* KORAPAY */}

//                         <div
//                             className={`payment-item ${
//                                 payment === "korapay" ? "selected" : ""
//                             } disabled`}
//                         >
//                             <div className="payment-left">

//                                 <img
//                                     src={korapayLogo}
//                                     alt="Korapay"
//                                     className="payment-logo"
//                                 />

//                                 <div>
//                                     <h4>
//                                         Korapay
//                                         <span className="gateway-status">
//                                             Temporarily unavailable
//                                         </span>
//                                     </h4>

//                                     <small>
//                                         Cards • Bank Transfer
//                                     </small>
//                                 </div>

//                             </div>

//                             <input
//                                 type="radio"
//                                 checked={payment === "korapay"}
//                                 readOnly
//                                 disabled
//                             />
//                         </div>

//                         {/* NOWPAYMENTS */}

//                         <div
//                             className={`payment-item ${
//                                 payment === "nowpayments" ? "selected" : ""
//                             }`}
//                             onClick={() => setPayment("nowpayments")}
//                         >
//                             <div className="payment-left">

//                                <img
//                                     src={USDTLogo}
//                                     alt="USDT"
//                                     className="payment-logo"
//                                 />

//                                 <div>
//                                     <h4>NOWPayments</h4>

//                                     <small>
//                                         USDT • TRC20
//                                     </small>
//                                 </div>

//                             </div>

//                             <input
//                                 type="radio"
//                                 checked={payment === "nowpayments"}
//                                 readOnly
//                             />
//                         </div>

//                         <hr />

//                         {/* STEP 3 */}

//                         <div className="step-title">
//                             <span>3</span>
//                             Top-Up Summary
//                         </div>

//                         <div className="summary-box">

//                             <div className="summary-row">
//                                 <span>Amount</span>

//                                 <strong>
//                                     ₦{Number(amount || 0).toLocaleString()}
//                                 </strong>
//                             </div>

//                             <div className="summary-row">
//                                 <span>Processing Fee</span>

//                                 <strong>₦0</strong>
//                             </div>

//                             <hr />

//                             <div className="summary-row total">

//                                 <span>You will receive</span>

//                                 <h2>
//                                     ₦{Number(amount || 0).toLocaleString()}
//                                 </h2>

//                             </div>

//                         </div>

//                         <button
//                             className="payment-btn"
//                             onClick={handlePayment}
//                             disabled={loading}
//                         >
//                             {loading
//                                 ? "Redirecting..."
//                                 : "Continue To Payment"}

//                             <FiArrowRight />
//                         </button>

//                     </div>

//                 </div>
//             </div>

//         </div>
//     );
// };

// export default FundWallet;


import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiArrowRight, FiCopy, FiCheck, FiArrowLeft } from "react-icons/fi";

import flutterwaveLogo from "../assets/flutterwave.png";
import korapayLogo from "../assets/korapay.png";
import USDTLogo from "../assets/usdt-logo.png";

import "../styles/fundwallet.css";

const API_URL = process.env.REACT_APP_API_URL;

const quickAmounts = [1000, 5000, 10000, 50000];

const FundWallet = () => {
    const [amount, setAmount] = useState(5000);
    const [payment, setPayment] = useState("flutterwave");
    const [loading, setLoading] = useState(false);

    const [paymentDetails, setPaymentDetails] = useState(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        document.title = "Fund Wallet - RealSMS";
    }, []);

    const disabledGateways = {
        flutterwave: false,
        korapay: true,
        nowpayments: false,
    };

    // =============================
    // Copy USDT Address
    // =============================

    const copyAddress = async () => {
        try {
            await navigator.clipboard.writeText(
                paymentDetails.pay_address
            );

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch (error) {
            alert("Unable to copy address. Please copy it manually.");
        }
    };

    // =============================
    // Back to Funding
    // =============================

    const handleBack = () => {
        setPaymentDetails(null);
        setCopied(false);
        setLoading(false);
    };

    // =============================
    // Initialize Payment
    // =============================

    const handlePayment = async () => {
        try {
            if (!amount || Number(amount) < 1000) {
                return alert("Minimum funding amount is ₦1,000");
            }

            if (Number(amount) > 500000) {
                return alert("Maximum funding amount is ₦500,000");
            }

            if (!Number.isFinite(Number(amount))) {
                return alert("Enter a valid funding amount");
            }

            setLoading(true);

            const token = localStorage.getItem("token");

            if (!token) {
                throw new Error("Please login to continue");
            }

            const endpoints = {
                flutterwave: "/api/flutterwave/init",
                korapay: "/api/korapay/init",
                nowpayments: "/api/nowpayments/init",
            };

            const endpoint = endpoints[payment];

            if (!endpoint) {
                throw new Error("Invalid payment method selected");
            }

            const response = await axios.post(
                `${API_URL}${endpoint}`,
                {
                    amount: Number(amount),
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log("Payment Response:", response.data);

            // NOWPAYMENTS DIRECT PAYMENT
            if (payment === "nowpayments") {
                const details = response.data;

                if (
                    !details.pay_address ||
                    !details.pay_amount ||
                    !details.payment_id
                ) {
                    throw new Error(
                        "USDT payment details were not returned. Please try again."
                    );
                }

                setPaymentDetails(details);
                return;
            }

            // FLUTTERWAVE / KORAPAY
            let checkoutUrl = "";

            if (payment === "flutterwave") {
                checkoutUrl = response.data.paymentUrl;
            }

            if (payment === "korapay") {
                checkoutUrl = response.data.checkout_url;
            }

            if (!checkoutUrl) {
                throw new Error("Checkout URL missing");
            }

            window.location.href = checkoutUrl;

        } catch (err) {
            console.error("Payment Error:", err);

            alert(
                err?.response?.data?.message ||
                err.message ||
                "Payment initialization failed"
            );

        } finally {
            setLoading(false);
        }
    };

    // =============================
    // USDT PAYMENT SCREEN
    // =============================

    if (paymentDetails) {
        return (
            <div className="fund-page">

                <div className="fund-wallet-header">
                    <h1>Complete USDT Payment</h1>

                    <p>
                        Send USDT to the wallet address below
                        to fund your RealSMS account.
                    </p>
                </div>

                <div className="fund-grid">
                    <div className="fund-card usdt-payment-card">

                        <button
                            className="usdt-back-btn"
                            onClick={handleBack}
                            type="button"
                        >
                            <FiArrowLeft />
                            Back
                        </button>

                        <div className="usdt-payment-header">
                            <img
                                src={USDTLogo}
                                alt="USDT"
                            />

                            <div>
                                <h3>USDT Payment</h3>
                                <span>NOWPayments</span>
                            </div>
                        </div>

                        <div className="usdt-status">
                            <span className="usdt-status-dot"></span>
                            Waiting for payment
                        </div>

                        <div className="usdt-amount-box">

                            <span>Amount to send</span>

                            <h1>
                                {paymentDetails.pay_amount} USDT
                            </h1>

                            <small>
                                Exact payment amount required
                            </small>

                        </div>

                        <div className="usdt-network-box">

                            <span>Payment Network</span>

                            <strong>
                                TRON (TRC20)
                            </strong>

                        </div>

                        <div className="usdt-address-section">

                            <label>
                                USDT Receiving Address
                            </label>

                            <div className="usdt-address-box">

                                <p>
                                    {paymentDetails.pay_address}
                                </p>

                                <button
                                    type="button"
                                    onClick={copyAddress}
                                    title="Copy address"
                                >
                                    {copied ? (
                                        <FiCheck />
                                    ) : (
                                        <FiCopy />
                                    )}
                                </button>

                            </div>

                            <small>
                                {copied
                                    ? "Address copied successfully!"
                                    : "Copy this address and send the exact USDT amount."
                                }
                            </small>

                        </div>

                        <div className="usdt-warning">

                            <strong>Important</strong>

                            <p>
                                Only send USDT using the TRC20 network.
                                Make sure you send the exact amount
                                displayed above. Using another network
                                may result in loss of funds.
                            </p>

                        </div>

                        <div className="usdt-reference">

                            <span>Payment Reference</span>

                            <strong>
                                {paymentDetails.reference}
                            </strong>

                        </div>

                        <div className="usdt-footer">

                            <FiCheck />

                            Your wallet will be credited automatically
                            once NOWPayments confirms your payment.

                        </div>

                        <button
                            className="payment-btn"
                            type="button"
                            onClick={handleBack}
                        >
                            Back to Funding
                            <FiArrowRight />
                        </button>

                    </div>
                </div>

            </div>
        );
    }

    // =============================
    // NORMAL FUND WALLET SCREEN
    // =============================

    return (
        <div className="fund-page">

            <div className="fund-wallet-header">
                <h1>Fund Wallet</h1>

                <p>
                    Top up your wallet instantly using a payment
                    method of your choice.
                </p>
            </div>

            <div className="fund-grid">
                <div>

                    <div className="fund-card">

                        <h3 className="section-heading">
                            Instant Top-Up
                        </h3>

                        {/* STEP 1 */}

                        <div className="step-title">
                            <span>1</span>
                            Enter Amount
                        </div>

                        <div className="amount-box">
                            <span>₦</span>

                            <input
                                type="number"
                                min="1000"
                                max="500000"
                                value={amount}
                                placeholder="Enter amount"
                                onChange={(e) =>
                                    setAmount(e.target.value)
                                }
                            />
                        </div>

                        <div className="quick-amounts">

                            {quickAmounts.map((amt) => (
                                <button
                                    key={amt}
                                    type="button"
                                    className={
                                        Number(amount) === amt
                                            ? "amount-btn active"
                                            : "amount-btn"
                                    }
                                    onClick={() => setAmount(amt)}
                                >
                                    ₦{amt.toLocaleString()}
                                </button>
                            ))}

                        </div>

                        <p className="limit">
                            Min: ₦1,000 • Max: ₦500,000
                        </p>

                        <hr />

                        {/* STEP 2 */}

                        <div className="step-title">
                            <span>2</span>
                            Select Payment Method
                        </div>

                        {/* FLUTTERWAVE */}

                        <div
                            className={`payment-item ${
                                payment === "flutterwave" ? "selected" : ""
                            }`}
                            onClick={() => {
                                if (!disabledGateways.flutterwave) {
                                    setPayment("flutterwave");
                                }
                            }}
                        >
                            <div className="payment-left">

                                <img
                                    src={flutterwaveLogo}
                                    alt="Flutterwave"
                                    className="payment-logo"
                                />

                                <div>
                                    <h4>Flutterwave</h4>

                                    <small>
                                        Cards • Bank Transfer • USSD
                                    </small>
                                </div>

                            </div>

                            <input
                                type="radio"
                                checked={payment === "flutterwave"}
                                readOnly
                            />

                        </div>

                        {/* KORAPAY */}

                        <div
                            className="payment-item disabled"
                        >
                            <div className="payment-left">

                                <img
                                    src={korapayLogo}
                                    alt="Korapay"
                                    className="payment-logo"
                                />

                                <div>
                                    <h4>
                                        Korapay

                                        <span className="gateway-status">
                                            Temporarily unavailable
                                        </span>
                                    </h4>

                                    <small>
                                        Cards • Bank Transfer
                                    </small>
                                </div>

                            </div>

                            <input
                                type="radio"
                                checked={false}
                                readOnly
                                disabled
                            />

                        </div>

                        {/* NOWPAYMENTS */}

                        <div
                            className={`payment-item ${
                                payment === "nowpayments" ? "selected" : ""
                            }`}
                            onClick={() => setPayment("nowpayments")}
                        >
                            <div className="payment-left">

                                <img
                                    src={USDTLogo}
                                    alt="USDT"
                                    className="payment-logo"
                                />

                                <div>
                                    <h4>NOWPayments</h4>

                                    <small>
                                        USDT • TRC20
                                    </small>
                                </div>

                            </div>

                            <input
                                type="radio"
                                checked={payment === "nowpayments"}
                                readOnly
                            />

                        </div>

                        <hr />

                        {/* STEP 3 */}

                        <div className="step-title">
                            <span>3</span>
                            Top-Up Summary
                        </div>

                        <div className="summary-box">

                            <div className="summary-row">
                                <span>Amount</span>

                                <strong>
                                    ₦{Number(amount || 0).toLocaleString()}
                                </strong>
                            </div>

                            <div className="summary-row">
                                <span>Processing Fee</span>

                                <strong>₦0</strong>
                            </div>

                            <hr />

                            <div className="summary-row total">

                                <span>You will receive</span>

                                <h2>
                                    ₦{Number(amount || 0).toLocaleString()}
                                </h2>

                            </div>

                        </div>

                        <button
                            className="payment-btn"
                            onClick={handlePayment}
                            disabled={loading}
                        >
                            {loading
                                ? "Processing..."
                                : "Continue To Payment"}

                            <FiArrowRight />
                        </button>

                    </div>

                </div>
            </div>

        </div>
    );
};

export default FundWallet;
