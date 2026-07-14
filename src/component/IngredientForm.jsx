/* รับผิดชอบเฉพาะการเพิ่มวัตถุดิบ */

import React from "react"

export default function IngredientForm({ingredient,setIngredient}) {
    
    const [input,setInput] = React.useState("")

    function onAdd() {
            if (input.trim() === "") return;
            setIngredient([...ingredient, input]);
            setInput("");
    }

    return (
        <div className="flex justify-center gap-7 my-5">
            <input
                className="w-2xl px-3 py-2 text-lg border border-green-700 rounded-md focus:border-green-700"
                type="text"
                value={input}
                placeholder="e.g. egg"
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") onAdd()
                }}
            />

            <button 
                className="px-2.5 py-3 bg-green-700 text-white text-lg rounded-md hover:bg-green-800 cursor-pointer"
                onClick={onAdd}
            >
                Add ingredient
            </button>
        </div>
    )
}