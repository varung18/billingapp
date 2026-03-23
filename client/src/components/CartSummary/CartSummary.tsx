import './CartSummary.css';
import {type SetStateAction, useContext, useState} from "react";
import {AppContext} from "../../context/AppContext.tsx";
import {createOrder, deleteOrder} from "../../Service/OrderService.ts";
import toast from "react-hot-toast";
import {createRazorpayOrder, verifyPayment} from "../../Service/PaymentService.ts";
import {AppConstants} from "../../util/constants.ts";
import ReceiptPopup from "../ReceiptPopup/ReceiptPopup.tsx";

interface CartSummaryProps {
    customerName: string,
    mobileNumber: string,
    setMobileNumber: React.Dispatch<SetStateAction<string>>
    setCustomerName: React.Dispatch<SetStateAction<string>>
}

const CartSummary = ({customerName, mobileNumber, setMobileNumber, setCustomerName} : CartSummaryProps) => {

    const {cartItems, clearCart} = useContext(AppContext);

    const [isProcessing, setIsProcessing] = useState(false);
    const [orderDetails, setOrderDetails] = useState<any | null>(null);
    const [showPopUp,  setShowPopup] = useState(false);

    const totalAmount = cartItems.reduce((total : number, item : any) => total + item.price + item.quantity, 0);
    const tax = totalAmount *  0.01;
    const grandTotal = totalAmount + tax;

    const clearAll = () => {
        setCustomerName("");
        setMobileNumber("");
        clearCart();
    }

    const placeOrder = () => {
        setShowPopup(true);
        clearAll();
    }

    const handlePrintReceipt = () => {
        window.print();
    }

    const loadRazorpayScript = () => {
        return new Promise ((resolve, reject) => {
            const script = document.createElement('script');
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.appendChild(script);
        })
    }

    const deleteOrderOnFailure = async (orderId : string) => {
        try {
            await deleteOrder(orderId);
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    }

    const completePayment = async (paymentMode: any) => {
        if (!customerName || !mobileNumber) {
            toast.error("Please enter customer details");
            return;
        }

        if (cartItems.length === 0) {
            toast.error("Why dont you fill up some items onto your cart?");
            return;
        }

        const orderData = {
            customerName,
            phoneNumber: mobileNumber,
            cartItems,
            subtotal: totalAmount,
            tax,
            grandTotal,
            paymentMethod: paymentMode.toUpperCase()
        }
        setIsProcessing(true);

        try {
            const response = await createOrder(orderData);
            const savedData = response.data;
            if (response.status === 201 && paymentMode === "CASH") {
                toast.success("Cash Received");
                setOrderDetails(savedData);
            } else if (response.status === 201 && paymentMode === "UPI") {
                const razorpayLoaded = await loadRazorpayScript();
                if (!razorpayLoaded) {
                    toast.error('Unable to find razorpay');
                    await deleteOrderOnFailure(savedData.orderId);
                    return;
                }

                const razorpayResponse = await createRazorpayOrder({amount: grandTotal, currency: "INR"});
                const options ={
                    key: AppConstants.RAZORPAY_KEY_ID,
                    amount: razorpayResponse.data.amount,
                    currency: razorpayResponse.data.currency,
                    order_id:  razorpayResponse.data.id,
                    name: "My Retail Shop",
                    description: "Order Payment",
                    handler: async function (response: any) {
                        await verifyPaymentHandler(response, savedData);
                    },
                    prefill: {
                        name: customerName,
                        contact: mobileNumber
                    },
                    theme: {
                        color: "#3399cc"
                    },
                    modal: {
                        ondismiss: async () => {
                            await deleteOrderOnFailure(savedData.orderId);
                            toast.error("Payment cancelled");
                        }
                    },
                };
                const rzp = new window.Razorpay(options);
                rzp.on("payment.failed", async (response : any) => {
                    await deleteOrderOnFailure(savedData.orderId);
                    toast.error("Payment failed");
                    console.error(response.error.description);
                });
                rzp.open();
            }
        } catch (error) {
            console.error(error);
            toast.error("Payment processing failed");
        } finally {
            setIsProcessing(false);
        }
    }

    const verifyPaymentHandler = async (response : any, savedOrder: any) => {
        const paymentData = {
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
            orderId: savedOrder.orderId
        };
        try {
            const paymentResponse  = await verifyPayment(paymentData);
            if (paymentResponse.status === 200) {
                toast.success("Payment Successful");
                setOrderDetails( {
                    ...savedOrder,
                    paymentDetails: {
                        razorpayOrderId: response.razorpay_order_id,
                        razorpayPaymentId: response.razorpay_payment_id,
                        razorpaySignature: response.razorpay_signature
                    },
                });
            } else  {
                toast.error("Payment processing failed");
            }
        } catch (error) {
            console.error(error);
            toast.error("Payment failed");
        }
    }

    return (
        <div className="mt-2">
            <div className="cart-summary-details">
                <div className="d-flex justify-content-between mb-2">
                    <span className="text-light">Item: </span>
                    <span className="text-light">&#8377;{totalAmount.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                    <span className="text-light">Tax: </span>
                    <span className="text-light">&#8377;{tax.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-4">
                    <span className="text-light">Total: </span>
                    <span className="text-light">&#8377;{grandTotal.toFixed(2)}</span>
                </div>
            </div>

            <div className="d-flex gap-3">
                <button className="btn btn-success flex-grow-1"
                    onClick={() => completePayment("CASH")}
                    disabled={isProcessing}>
                    {isProcessing ? "Please wait..." : "Cash"}
                </button>
                <button className="btn btn-primary flex-grow-1"
                        onClick={() => completePayment("UPI")}
                        disabled={isProcessing}>
                    {isProcessing ? "Please wait..." : "UPI"}
                </button>
            </div>
            <div className="d-flex gap-3 mt-3">
                <button className="btn btn-warning flex-grow-1"
                    onClick={placeOrder}
                    disabled={isProcessing || !orderDetails}>
                    Place Order
                </button>
            </div>
            {
                showPopUp && (
                    <ReceiptPopup
                        orderDetails={{
                            ...orderDetails,
                            razorpayOrderId: orderDetails?.paymentDetails?.razorpayOrderId,
                            razorpayPaymentId: orderDetails?.paymentDetails?.razorpayPaymentId
                        }}
                        onClose={() => setShowPopup(false)}
                        onPrint={handlePrintReceipt}
                    />
                )
            }
        </div>
    )
}

export default CartSummary;