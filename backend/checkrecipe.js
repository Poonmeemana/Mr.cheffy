const Recipe = require("./models/Recipe");

console.log("Model file:", require.resolve("./models/Recipe"));

async function check() {
  const recipe = new Recipe({
    title: "Validation check",
    description: "Test only",
    image: "https://example.com/test.jpg",
    cookTime: 5,
    ingredients: [{ name: "egg", weight: 90 }],
    instructions: ["Test instruction"],
  });

  try {
    await recipe.validate();
    console.log("UNEXPECTED: weight 90 passed validation.");
  } catch (error) {
    console.log("Validation rejected:");
    console.log(error.message);
  }
}

check().catch(console.error);
