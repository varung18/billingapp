import axios from "axios";

interface Data {
    amount: number,
    currency: string
}

export const createRazorpayOrder = async (data : Data) => {
    return await axios.post("http://localhost:8080/api/v1.0/payments/create-order", data, {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}

export const verifyPayment = async (paymentData : any) => {
    return await axios.post("http://localhost:8080/api/v1.0/payments/verify", paymentData, {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}