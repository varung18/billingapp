import './DisplayCategory.css';
import Category from "../Category/Category.tsx";
import {assets} from "../../assets/assets.ts";

interface CategoryType {
    categoryId: number,
    name: string,
    imgUrl: string,
    items: number,
    bgColor: string,
    price: number
}

interface DisplayCategoryProps {
    categories: CategoryType[],
    selectedCategory: string | number | null,
    setSelectedCategory: (id: any) => void
}

const DisplayCategory = ({categories, selectedCategory, setSelectedCategory} : DisplayCategoryProps) => {
    return (
        <div className="row g-3" style={{width: '100%', margin: 0}}>
            <div key="all" className="col-md-3 col-sm-6" style={{padding: '0'}}>
                <Category
                    categoryName="All Items"
                    imgUrl={assets.checked}
                    numberOfItems={categories.reduce((acc, cat) => acc + cat?.items, 0)}
                    bgColor="#6c757d"
                    isSelected={selectedCategory === ""}
                    onClick={() => setSelectedCategory("")}
                />
            </div>
            {categories.map((category) => (
                <div key={category.categoryId} className="col-md-3 col-sm-6" style={{padding: '0'}}>
                    <Category
                        categoryName={category.name}
                        imgUrl={category.imgUrl}
                        numberOfItems={category.items}
                        bgColor={category.bgColor}
                        isSelected={selectedCategory === category.categoryId}
                        onClick={() => setSelectedCategory(category.categoryId)}
                    />
                </div>
            ))}
        </div>
    )
}

export default DisplayCategory;