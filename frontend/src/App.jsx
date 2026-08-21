import { Routes, Route } from "react-router-dom";
import Header from "./component/Header"
import Main from "./component/Main"
import RecipePage from "./component/RecipePage"

export default function App() {

    return (
        <>
            <Header />
            <Routes>
                <Route
                    path="/"
                    element={
                        <Main />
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