/* แสดงรายการวัตถุดิบ */
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBasketShopping
} from "@fortawesome/free-solid-svg-icons";

export default function IngredientList({ingredient,setIngredient}) {

    function onRemove(name) {
        const newIngredient = ingredient.filter(item => item !== name)
        setIngredient(newIngredient)
    }

    return (
        <div className="mt-10 rounded-3xl border border-green-200 bg-white p-6 shadow-md">
             <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                    <FontAwesomeIcon
                        icon={faBasketShopping}
                        className="text-xl text-green-700"
                    />
                </div>
                <h2 className="text-2xl font-bold text-green-800">
                    Your Ingredients
                </h2>
            </div>

            <ul className="flex flex-wrap gap-2.5 list-none p-0 mt-2.5">
                {ingredient.map((item, index) => (
                    <li className="flex gap-3 px-1.5 py-2 bg-[#e8f5e9] border rounded-2xl text-sm" key={item}>
                        {item}
                        <button 
                            className="border-none"
                            onClick={() => onRemove(item)}
                        >
                             ✕
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}