import {useContext, useEffect, useState} from "react";
import {assets} from "../../assets/assets.ts";
import toast from "react-hot-toast";
import {addCategory} from "../../Service/CategoryService.ts";
import {AppContext} from "../../context/AppContext.tsx";

const CategoryForm = () => {
    const context = useContext(AppContext);
    if (!context)
        throw new Error("useAppContext must be defined within AppContextProvider");

    const {categories, setCategories} = context;
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState<File | null>(null);
    const [data, setData] = useState({
        name: "",
        description: "",
        bgColor: "#2c2c2c"
    })

    useEffect(() => {
        console.log(data)
    }, [data]);

    const onChangeHandler = (e: { target: { name: any; value: any; }; }) => {
        const name = e.target.name;
        const value = e.target.value;
        setData((data) => ({...data, [name] : value}));
    }

    const onSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(!image) {
            toast.error("Please select image before submitting");
            return;
        }
        setLoading(true);
        const formData = new FormData();
        formData.append("category", JSON.stringify(data));
        formData.append("file", image);
        try {
            const response = await addCategory(formData);
            if (response.status === 201) {
                setCategories([...categories, response.data]);
                toast.success("Category Added");
                setData({
                    name: "",
                    description: "",
                    bgColor: "#2c2c2c",
                });
                setImage(null);
            }
        } catch (err) {
            console.error(err);
            toast.error("Error Adding category");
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
                                <label htmlFor="image" className="form-label">
                                    <img src={image ? URL.createObjectURL(image) : assets.upload} alt="" width={48}/>
                                </label>
                                <input type="file" name="image" id="image" className="form-control" hidden
                                onChange={(e) => {
                                    const file = e?.target?.files?.[0];
                                    if (file)
                                        setImage(file);
                                }}/>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input type="text"
                                       id="name"
                                       name="name"
                                       className="form-control"
                                       placeholder="Category Name"
                                       onChange={onChangeHandler}
                                       value={data.name}
                                       required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="description" className="form-label">Description</label>
                                <textarea
                                        rows={5}
                                       id="description"
                                       name="description"
                                       className="form-control"
                                       placeholder="Write Content here..."
                                        onChange={onChangeHandler}
                                        value={data.description}
                                ></textarea>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="bgColor" className="form-label">Background Color</label>
                                <br/>
                                <input
                                    type="color"
                                    name="bgColor"
                                    id="bgColor"
                                    onChange={onChangeHandler}
                                    value={data.bgColor}
                                    placeholder="#ffffff"/>
                            </div>
                            <button type="submit" className="btn btn-warning w-100"
                            disabled={loading}>{loading ? "Loading..." : "Submit"}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CategoryForm;