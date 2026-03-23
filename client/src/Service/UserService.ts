import axios, {type AxiosResponse} from "axios";

interface User {
    name: string,
    email: string,
    password: string,
    role: string
}

export const addUser = async (user: User) :Promise<AxiosResponse<User>> => {
    return await axios.post('http://localhost:8080/api/v1.0/admin/register', user, {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}

export const deleteUser = async (userId: string | number) :Promise<AxiosResponse<void>> => {
    return await axios.delete(`http://localhost:8080/api/v1.0/admin/users/${userId}`, {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}})
}

export const fetchUsers = async () :Promise<AxiosResponse<User[]>> => {
    return await axios.get('http://localhost:8080/api/v1.0/admin/users', {headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`}});
}