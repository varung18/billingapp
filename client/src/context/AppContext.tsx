import React, {createContext, type PropsWithChildren, useEffect, useState} from "react";
import {fetchCategories} from "../Service/CategoryService.ts";
import {fetchItems} from "../Service/ItemService.ts";


type AuthType = {
    role: string | null,
    token: string | null
}

type AppContextType = {
    categories: any,
    setCategories: React.Dispatch<React.SetStateAction<any[]>>,
    auth: AuthType,
    setAuth: React.Dispatch<React.SetStateAction<AuthType>>,
    itemsData: any,
    setItemsData: React.Dispatch<React.SetStateAction<any[]>>,
    cartItems: any,
    setCartItems: React.Dispatch<React.SetStateAction<any[]>>,
    addToCart: any,
    updateQuantity: any,
    removeToCart: any,
    clearCart: any
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

export const AppContextProvider = ({children}: PropsWithChildren) => {

    const [categories, setCategories] = useState<any[]>([]);
    const [itemsData, setItemsData] = useState<any[]>([]);
    const [auth, setAuth] = useState<AuthType>({token: null, role: null});
    const [cartItems, setCartItems] = useState<any[]>([]);

    const addToCart = (item : {itemId: string}) => {
        const existingItem = cartItems.find(cartItem => cartItem.itemId === item.itemId);
        console.log(existingItem);
        if(existingItem) {
            setCartItems(cartItems.map(cartItem => cartItem.itemId === item.itemId ? {...cartItem, quantity: cartItem.quantity +1} : cartItem));
        } else {
            setCartItems([...cartItems, {...item, quantity : 1}]);
        }
    }

    const removeToCart = (itemId : string) => {
        setCartItems(cartItems.filter(item => item.itemId !== itemId));
    }

    const updateQuantity = (itemId : string, newQuantity : string | number) => {
        setCartItems(cartItems.map(item => item.itemId === itemId ? {...item, quantity : newQuantity} : item))
    }

    useEffect( () => {
        async function loadData() {

            if (localStorage.getItem("role") && localStorage.getItem("token")) {
                setAuth({
                    token: localStorage.getItem("token"),
                    role: localStorage.getItem("role")
                })
            }

            const response : any = await fetchCategories();
            const itemsResponse : any = await fetchItems();
            setCategories(response.data);
            setItemsData(itemsResponse.data);
        }
        loadData();
    }, []);

    const clearCart = () => {
        setCartItems([]);
    }

    const contextValue ={
        categories, setCategories,
        auth, setAuth,
        itemsData, setItemsData,
        cartItems, setCartItems, clearCart,
        addToCart, removeToCart, updateQuantity
    }

    return <AppContext.Provider value={contextValue}>
        {children}
    </AppContext.Provider>
}