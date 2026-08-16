import React from "react";
import { Routes, Route } from "react-router-dom";
import Ingredient from "./Ingredient";
import GetRecipe from "./GetRecipe"
import recipes from "../data/recipes"

export default function Main({recipe,setRecipe}) {

    const [ingredient, setIngredient] = React.useState(() => {
        return JSON.parse(localStorage.getItem("ingredient")) || []
    });
    const [input, setInput] = React.useState("");

    React.useEffect(() => {
        localStorage.setItem("ingredient",JSON.stringify(ingredient))
    }, [ingredient])

    return (
        <>
            {/*แสดงรายการวัตถุดิบ */}
            <Ingredient
                ingredient={ingredient}
                setIngredient={setIngredient}
            />

            {/* ปุ่มสำหรับสร้างสูตรอาหาร */}
            <GetRecipe
                ingredient={ingredient}
                recipe={recipe}
                setRecipe={setRecipe}
            />

        </>
    );
}