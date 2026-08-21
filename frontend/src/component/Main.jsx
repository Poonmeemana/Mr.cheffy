import React from "react";
import Ingredient from "./Ingredient";
import GetRecipe from "./GetRecipe"

export default function Main() {

    const [recipe,setRecipe] = React.useState(null)

    const [ingredient, setIngredient] = React.useState(() => {
        return JSON.parse(localStorage.getItem("ingredient")) || []
    });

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