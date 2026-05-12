import React from 'react'
import { createOrder, verufyOrder } from '../api/payment'

function PaymentView() {

    const handlePayment=async()=>{
        const order=await createOrder(500)
        const options={
            key:"",
            amount:order.amount,
            currency:"INR",
            order_id:order.id,
            handler:async function(response){
                const verifyRes=await verufyOrder(response);
                alert(verifyRes.data.success ? "payment Success":"Payment Failed")
            }
        }
        const rzp=new window.Razorpay(options)
        rzp.open()
    }
  return (
    <div>
       <button onClick={handlePayment}>Pay ₹500</button>
    </div>
  )
}

export default PaymentView