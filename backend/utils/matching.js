function findMatchingRecipe(userIngredients, recipes) {
    return recipes
        .map(recipe => {
            const result = matchRecipe(
                userIngredients,
                recipe.ingredients
            )

            return {
                id: recipe._id,
                title: recipe.title,
                image: recipe.image,
                cookTime: recipe.cookTime,
                ingredients: recipe.ingredients,
                instructions: recipe.instructions,
                score: result.score,
                missing: result.missing
            }
        })
        .filter(recipe => recipe.score > 0)
        .sort((a, b) => b.score - a.score)
}

function matchRecipe(userIngredients, recipeIngredients) {

    let score=0;

    recipeIngredients.forEach(item => {
        if(userIngredients.includes(item.name)) {
            score += item.weight
        }
    });

    const missing = recipeIngredients.filter(item =>
        !userIngredients.includes(item.name)
    )

    return {
        score,
        missing
    }
}

module.exports = {
    findMatchingRecipe,
    matchRecipe
}