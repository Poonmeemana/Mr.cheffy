/* ปุ่มสำหรับสร้างสูตรอาหาร */

import React from "react"
import Recipe from "./Recipe.jsx"
import { findMatchingRecipe } from "../../api/recipes.js"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faWandMagicSparkles
} from "@fortawesome/free-solid-svg-icons";

export default function GetRecipe({ingredient,recipe,setRecipe}) {

    const [loading, setLoading] = React.useState(false)

    async function findRecipe() {
        if(!ingredient) return;
        setLoading(true)
        const result = await findMatchingRecipe(ingredient)
        setRecipe(result)
        setLoading(false)
    }

    return (
        <>
            <button
                onClick={findRecipe}
                disabled={loading}
                className="mx-auto mt-8 flex w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700 disabled:opacity-60 md:max-w-xl lg:max-w-2xl"
            >
                <FontAwesomeIcon icon={faWandMagicSparkles} />
                {loading ? "Finding..." : "Find Recipe"}
            </button>


            <Recipe 
                recipe={recipe}
            />
        </>
    )
}