import {useState} from "react";
import {addUser} from "../../Service/UserService.ts";
import toast from "react-hot-toast";

const UserForm = ({setUsers}: any) => {

    const[loading, setLoading] = useState(false);
    const[data, setData] = useState({
        name: "",
        email: "",
        password: "",
        role: "ROLE_USER"
    });

    const onChangeHandler = (e: {target :  {name : string, value: string}}) => {
        const name = e.target.name;
        const value = e.target.value;
        setData((data) => ({...data, [name]: value}));
    }

    const onSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response  = await addUser(data);
            setUsers((prevUsers: any) => [...prevUsers, response.data]);
            toast.success("User added successfully");
            setData( {
                name: "",
                email: "",
                password: "",
                role: "ROLE_USER"
            })
        } catch (error) {
            console.error(error);
            toast.error("Error occurred while adding the user");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="mx-2 mt-2">
            <div className="row">
                <div className="card col-md-12 form-container">
                    <div className="card-body">
                        <form onSubmit={onSubmitHandler}>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input type="text"
                                       id="name"
                                       name="name"
                                       className="form-control"
                                       placeholder="e.g., John Doe"
                                       onChange={onChangeHandler}
                                       value={data.name}
                                       required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Email</label>
                                <input type="email"
                                       id="email"
                                       name="email"
                                       className="form-control"
                                       placeholder="yourname@example.com"
                                       onChange={onChangeHandler}
                                       value={data.email}
                                       required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Password</label>
                                <input type="password"
                                       id="password"
                                       name="password"
                                       className="form-control"
                                       placeholder="Enter your password..."
                                       onChange={onChangeHandler}
                                       value={data.password}
                                       required
                                />
                            </div>
                            <button type="submit" className="btn btn-warning w-100" disabled={loading}>
                                {loading? "Please Wait..." : "Save"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserForm;