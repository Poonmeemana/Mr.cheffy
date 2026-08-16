export function findMatchingRecipe(userIngredients, recipes) {
        return recipes
                .map(recipe => {
                    const result = matchRecipe(userIngredients,recipe.ingredients)
                    return {
                        id : recipe.id,
                        title : recipe.title,
                        image : recipe.image,
                        cookTime : recipe.cookTime,
                        ingredients : recipe.ingredients,
                        instructions : recipe.instructions,
                        score : result.score,
                        missing : result.missing,
                    };
                })
                .filter(recipe => recipe.score > 0)
                .sort((a,b) => b.score - a.score)
    }

export function matchRecipe(userIngredients, recipeIngredients) {
    const matched = recipeIngredients.filter(item => userIngredients.includes(item))
    const missing = recipeIngredients.filter(item => !userIngredients.includes(item))
    return {
        score: matched.length / recipeIngredients.length,
        missing
    };
}