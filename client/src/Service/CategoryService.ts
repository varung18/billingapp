import axios, {type AxiosResponse} from "axios";

interface Category {
    id?: number;
    name: string;
}

export const addCategory = async (category: FormData) :Promise<AxiosResponse<Category>> => {
    return await axios.post('http://localhost:8080/api/v1.0/admin/categories', category, {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}

export const deleteCategory = async (categoryId: string | number) :Promise<AxiosResponse<void>> => {
    return await axios.delete(`http://localhost:8080/api/v1.0/admin/categories/${categoryId}`, {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}})
}

export const fetchCategories = async () :Promise<AxiosResponse<Category[]>> => {
    return await axios.get('http://localhost:8080/api/v1.0/categories', {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}