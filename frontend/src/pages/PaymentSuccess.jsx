import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    
    // Razorpay appends ?razorpay_payment_id=xxx&razorpay_payment_link_id=yyy
    const paymentId = searchParams.get("razorpay_payment_id");
    const paymentStatus = searchParams.get("razorpay_payment_link_status");

    useEffect(() => {
        if (paymentId) {
            toast.success("Payment Successful! Order placed.", { position: "top-center" });
        }
    }, [paymentId]);

    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-5">
            {paymentId ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-10 flex flex-col items-center max-w-lg text-center shadow-lg">
                    <svg className="w-20 h-20 text-emerald-500 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
                    <p className="text-gray-600 mb-6">
                        Thank you for your purchase. Your payment was processed successfully through Razorpay.
                        <br/><br/>
                        <span className="text-sm text-gray-500">Payment ID: {paymentId}</span>
                    </p>
                    <button 
                        onClick={() => navigate("/")}
                        className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-md"
                    >
                        Continue Shopping
                    </button>
                </div>
            ) : (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-10 flex flex-col items-center max-w-lg text-center shadow-lg">
                    <svg className="w-20 h-20 text-red-500 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Payment Failed</h2>
                    <p className="text-gray-600 mb-6">
                        We couldn't process your payment. Please try again.
                    </p>
                    <button 
                        onClick={() => navigate("/cart")}
                        className="bg-red-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-md"
                    >
                        Return to Cart
                    </button>
                </div>
            )}
        </div>
    );
};

export default PaymentSuccess;
