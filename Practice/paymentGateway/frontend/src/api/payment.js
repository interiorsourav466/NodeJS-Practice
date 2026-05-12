import axios from 'axios'

export const createOrder=(myamount)=>{
    axios.post('http://localhost:5500/api/payment/create-order',{myamount})
}
export const verufyOrder=(mydata)=>{
    axios.post('http://localhost:5500/api/payment/verify-payment',{mydata})
}