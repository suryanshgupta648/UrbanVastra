import React from 'react'
import CartItem from '../components/Cart/CartItem'
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button'
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const CartPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleCheckout = async () => {
    if (location.pathname === "/cart") {
      navigate("/checkout?step=2");
      return;
    }

    try {
      toast.info("Processing payment request...");
      const response = await fetch("http://localhost:8081/api/payments/test", {
        method: "POST",
      });
      const data = await response.json();
      if (data.order_id) {
        const options = {
          key: data.key,
          amount: data.amount,
          currency: data.currency,
          name: "Urban Vastra",
          description: "Order Payment",
          order_id: data.order_id,
          handler: function (response) {
            navigate(`/payment/${data.order_id}`);
          },
          prefill: {
            name: "Urban Vastra Customer",
            email: "customer@urbanvastra.com",
            contact: "9999999999"
          },
          theme: {
            color: "#4f46e5" // Indigo 600
          }
        };
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (response){
           toast.error("Payment Failed: " + response.error.description);
        });
        rzp.open();
      } else {
        toast.error("Failed to get payment link: " + JSON.stringify(data));
        console.error("Failed to get payment link", data);
      }
    } catch (error) {
      toast.error("API Error: Make sure backend is running on 8081");
      console.error("Error calling payment API:", error);
    }
  }

  return (

    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'>
      <div className='lg:grid lg:grid-cols-4 gap-10 relative'>
          <div className='lg:col-span-3'>
            {[1,1,1,1].map((item, index)=> <CartItem key={index} />)}
          </div>

          <div className='col-span-1 mt-8 lg:mt-0' >
           <div className='pt-5 sticky top-24 px-5 pb-5 border border-gray-100 shadow-md bg-white rounded-xl'>
            <p className='uppercase font-bold text-gray-800 pb-4'>Price Details</p>
              <hr className='opacity-20' />
              <div className='space-y-3 font-semibold justify-between mb-4'>
              
              <div className="flex justify-between pt-3 text-gray-700">
                <span>Price</span>
                <span>₹4697 </span>
              </div>

              <div className="flex justify-between pt-3 text-gray-700">
                <span>Discount</span>
                <span className='text-emerald-600'>-₹3413 </span>
              </div>

              <div className="flex justify-between pt-3 text-gray-700">
                <span>Delivery Charges</span>
                <span className='text-emerald-600'>Free </span>
              </div>
                <hr className='opacity-20 mt-4 mb-2' />
              <div className="flex justify-between pt-3 text-lg font-bold text-gray-900">
                <span>Total Amount</span>
                <span>₹1278 </span>
              </div>
          </div>

           <div className='items-center mt-6'>
            <Button 
            onClick={handleCheckout}
            variant="contained" 
            sx={{ bgcolor: "#4f46e5", "&:hover": { bgcolor: "#4338ca" } }} 
            className='w-full py-3 font-bold text-lg rounded-lg shadow-md'>
              Checkout
            </Button> 
           </div> 
           </div>  
          </div>
      </div>
    </div>
  )
}

export default CartPage
