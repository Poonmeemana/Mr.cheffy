import { Routes, Route } from "react-router-dom";
import React  from "react";
import Header from "./component/Header"
import Main from "./component/Main"
import RecipePage from "./component/RecipePage"
import Recipe from "./component/Recipe";

export default function App() {

    const [recipe,setRecipe] = React.useState(null)

    return (
        <>
            <Header />
            <Routes>
                <Route
                    path="/"
                    element={
                        <Main
                            recipe={recipe}
                            setRecipe={setRecipe}
                        />
                    }
                />
                <Route
                    path="/recipe/:id"
                    element={
                        <RecipePage />
                    }
                />
            </Routes>
            
        </>
    )
}