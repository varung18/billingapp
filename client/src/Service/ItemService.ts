import axios, {type AxiosResponse} from "axios";

interface Item {
    name: number,
    categoryId: string,
    price: number,
    description: string
}

export const addItem = async (item: FormData) :Promise<AxiosResponse<Item>> => {
    return await axios.post('http://localhost:8080/api/v1.0/admin/items', item, {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}

export const deleteItem = async (itemId: string | number) :Promise<AxiosResponse<void>> => {
    return await axios.delete(`http://localhost:8080/api/v1.0/admin/items/${itemId}`, {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}

export const fetchItems = async () :Promise<AxiosResponse<Item[]>> => {
    return await axios.get('http://localhost:8080/api/v1.0/items', {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}