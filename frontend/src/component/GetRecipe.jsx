/* ปุ่มสำหรับสร้างสูตรอาหาร */

import React from "react"
import Recipe from "./Recipe.jsx"
import recipes  from "../data/recipes.js"
import { findMatchingRecipe } from "../utils/matching.js"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faWandMagicSparkles
} from "@fortawesome/free-solid-svg-icons";

export default function GetRecipe({ingredient,recipe,setRecipe}) {
    
    function findRecipe() {
        const result = findMatchingRecipe(ingredient, recipes)
        setRecipe(result)
    }
    
    return (
        <>
            <button
                onClick={findRecipe}
                className="mx-auto mt-8 flex w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-green-600 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-green-700 md:max-w-xl lg:max-w-2xl"
            >
                <FontAwesomeIcon icon={faWandMagicSparkles} />
                Find Recipe
            </button>
            
        
            <Recipe 
                recipe={recipe}
            />
        </>
    )
}