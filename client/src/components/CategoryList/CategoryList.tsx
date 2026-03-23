import './CategoryList.css'

import {useContext, useState} from "react";
import {AppContext} from "../../context/AppContext.tsx";
import {deleteCategory} from "../../Service/CategoryService.ts";
import toast from "react-hot-toast";

const CategoryList = () => {
    const context = useContext(AppContext);
    if (!context)
        throw new Error("useAppContext must be defined within AppContextProvider");

    const {categories, setCategories} = context;
    const [searchTerm, setSearchTerm] = useState('');
    const filteredCategories = categories.filter((category: { name: string; }) =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const deleteByCategoryId = async (categoryId: string) => {
        try {
            const response = await deleteCategory(categoryId);
            if (response.status === 204) {
                const updatedCategories = categories.filter((category: { categoryId: string; }) => category.categoryId !== categoryId);
                setCategories(updatedCategories);
                toast.success("Category Deleted Successfully")
            }
            else {
                toast.error("Unable to delete the category");
            }
        } catch (error) {
            console.error(error);
            toast.error("Unable to delete the category");
        }
    } // this one will unable to delete the categories whose doesnt have their own images

    return (
        <div className="category-list-container" style={{height: '100vh', overflowY: 'auto', overflowX: 'hidden'}}>
            <div className="row pe-2">
                <div className="input-group mb-3">
                    <input type="text" name="keyword" id="keyword"
                           placeholder="Search By Keyword..." className="form-control"
                           onChange= {(e) => setSearchTerm(e.target.value)}
                           value={searchTerm}/>
                    <span className="input-group-text bg-warning">
                        <i className="bi bi-search"></i>
                    </span>
                </div>
            </div>
            <div className="row g-3 p-2">
                {filteredCategories.map((category: any, index: any) => (
                    <div key={index} className="col-12">
                        <div className="card p-3" style={{backgroundColor: category.bgColor}}>
                            <div className="d-flex align-items-center">
                                <div style={{marginRight: '15px'}}>
                                    <img src={category.imgUrl} alt={category.name} className="category-image"/>
                                </div>
                                <div className="flex-grow-1">
                                    <h5 className="mb-1 text-white">{category.name}</h5>
                                    <h5 className="mb-0 text-white">{category.items} Items</h5>
                                </div>
                                <div>
                                    <button className="btn btn-danger btn-sm"
                                    onClick={() => deleteByCategoryId(category.categoryId)}>
                                        <i className="bi bi-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CategoryList;