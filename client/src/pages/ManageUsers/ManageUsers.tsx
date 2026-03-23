import './ManageUsers.css'
import UserForm from "../../components/UserForm/UserForm.tsx";
import UsersList from "../../components/UsersList/UsersList.tsx";
import {useEffect, useState} from "react";
import toast from "react-hot-toast";
import {fetchUsers} from "../../Service/UserService.ts";
import type {AxiosResponse} from "axios";

export interface User {
    name: string,
    email: string,
    password: string,
    role: string
}

const ManageUsers = () => {

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function loadUsers() {
            try {
                setLoading(true);
                const response: AxiosResponse<User[]> = await fetchUsers();
                setUsers(response?.data);
            } catch (error) {
                console.error(error);
                toast.error("Unable to fetch users");
            } finally {
                setLoading(false);
            }
        }
        loadUsers();
    }, []);

    return (
        <div className="users-container text-light">
            <div className="left-column">
                <UserForm setUsers={setUsers}/>
            </div>
            <div className="right-column">
                <UsersList users={users} setUsers={setUsers}/>
            </div>
        </div>
    )
}

export default ManageUsers;