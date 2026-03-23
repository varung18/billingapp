import './DisplayItems.css';
import {useContext, useState} from "react";
import {AppContext} from "../../context/AppContext.tsx";
import Item from "../Item/Item.tsx";
import SearchBox from "../SearchBox/SearchBox.tsx";

interface DisplayItemsProps {
    selectedCategory : string
}

const DisplayItems = ({selectedCategory} : DisplayItemsProps) => {
    const {itemsData} = useContext(AppContext);
    const [searchText, setSearchText] = useState("");

    const filteredItems = itemsData.filter((item : {categoryId: string}) => {
        if (!selectedCategory) return true;
        return item.categoryId === selectedCategory;
    }).filter((item : {name: string}) => item.name.toLowerCase().includes(searchText.toLowerCase()));

    return (
        <div className="p-3">
            <div className="d-flex justify-content-between align-items-center align-items-center mb-4">
                <div></div>
                <div>
                    <SearchBox onSearch={setSearchText}/>
                </div>
            </div>
            <div className="row g-3">
                {filteredItems.map((item: any) => (
                    <div key={item.itemId} className="col-md-4 col-sm-6">
                        <Item
                            itemName={item.name}
                            itemPrice={item.price}
                            itemImage={item.imgUrl}
                            itemId={item.itemId}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DisplayItems;