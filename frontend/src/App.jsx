import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import Main from "./component/Main";
import RecipePage from "./component/RecipePage";
import LoginPage from "./component/LoginPage";
import AdminPage from "./component/AdminPage";

export default function App() {
  const [recipe, setRecipe] = React.useState(null);
  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={<Main recipe={recipe} setRecipe={setRecipe} />}
        />
        <Route path="/recipe/:id" element={<RecipePage />} />
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </>
  );
}
