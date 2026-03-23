import axios, {type AxiosResponse} from "axios";

export interface CartItem {
    itemId: string;
    name: string;
    price: number;
    quantity: number;
}

export interface Order {
    customerName: string;
    phoneNumber: string;
    cartItems: CartItem[];
    subtotal: number;
    tax: number;
    grandTotal: number;
    paymentMethod: PaymentMethod;
}

export type PaymentMethod = "CASH" | "UPI";

export const latestOrders = async () => {
    return await axios.get("http://localhost:8080/api/v1.0/orders/latest", {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}

export const createOrder = async (order : Order) => {
    return await axios.post("http://localhost:8080/api/v1.0/orders", order, {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}

export const deleteOrder = async (id : string) :Promise<AxiosResponse<void>> => {
    return await axios.delete(`http://localhost:8080/api/v1.0/orders/${id}`, {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}