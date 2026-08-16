/* แสดงรายการวัตถุดิบ */
import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBasketShopping
} from "@fortawesome/free-solid-svg-icons";

export default function Ingredient({ingredient,setIngredient}) {

    function onRemove(name) {
        const newIngredient = ingredient.filter(item => item !== name)
        setIngredient(newIngredient)
    }

    const [input,setInput] = React.useState("")
    
    function onAdd() {
        const trimmed = input.trim().toLowerCase();
        if (trimmed === "") return;
        if (ingredient.includes(trimmed)) return;
        setIngredient([...ingredient, trimmed]);
        setInput("");
    }

    return (
        <div className="space-y-5 my-7 mx-10">
            <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100">
                    <FontAwesomeIcon
                        icon={faBasketShopping}
                        className="text-xl text-green-700"
                    />
                </div>
                <div className="flex flex-col justify-start ">
                    <h2 className="text-xl font-bold text-green-800 sm:text-2xl">
                        Your Ingredients
                    </h2>
                    <p className="text-sm text-gray-500">
                        Add the ingredients you already have.
                    </p>
                </div>
            </div>

            <div className="flex justify-center gap-7">
                <input
                    className="flex-1 px-3 py-2 text-lg border border-green-700 rounded-md focus:border-green-700"
                    type="text"
                    value={input}
                    placeholder="e.g. egg"
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") onAdd()
                    }}
                />

                <button 
                    className="w-full sm:w-50 px-4 py-3 bg-green-700 text-white text-lg rounded-md hover:bg-green-800 cursor-pointer"
                    onClick={onAdd}
                >
                    Add
                </button>
            </div>

            <ul className="flex flex-wrap gap-2.5 list-none p-0">
                {ingredient.map((item) => (
                    <li 
                        className="flex gap-3 px-3 py-2 bg-[#e8f5e9] border rounded-2xl text-md mt-4" 
                        key={item}
                    >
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