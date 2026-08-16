const recipes = [
    {
        id: 1,
        title: "Fried Rice",
        description: "A quick and delicious classic: warm fried rice tossed with fragrant garlic, scrambled eggs, and a savory splash of soy sauce.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
        cookTime: 20,
        ingredients: [
            "rice",
            "egg",
            "garlic",
            "soy sauce",
            "green onion"
        ],
        instructions: [
            "Heat oil in a pan.",
            "Cook the garlic until fragrant.",
            "Add the egg and scramble.",
            "Add cooked rice and stir well.",
            "Pour in soy sauce and mix.",
            "Top with green onion."
        ]
    },
    {
        id: 2,
        title: "Omelette",
        description: "A fluffy, buttery classic western omelette, gently folded with sweet sautéed onions and a touch of milk.",
        image: "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?auto=format&fit=crop&w=600&q=80",
        cookTime: 10,
        ingredients: [
            "egg",
            "onion",
            "milk",
            "butter"
        ],
        instructions: [
            "Beat eggs with milk.",
            "Cook onion in butter.",
            "Pour egg mixture into the pan.",
            "Fold the omelette and serve."
        ]
    },
    {
        id: 3,
        title: "Spaghetti Aglio e Olio",
        description: "A simple yet flavorful Italian classic: al dente spaghetti tossed in high-quality olive oil, golden garlic, and spicy chili flakes.",
        image: "https://images.unsplash.com/photo-1709736858169-23f20a77dbca?auto=format&fit=crop&w=600&q=80",
        cookTime: 15,
        ingredients: [
            "spaghetti",
            "garlic",
            "olive oil",
            "parsley",
            "chili flakes"
        ],
        instructions: [
            "Cook spaghetti until al dente.",
            "Heat olive oil.",
            "Cook garlic until golden.",
            "Add chili flakes.",
            "Mix spaghetti with the sauce.",
            "Top with parsley."
        ]
    },
    {
        id: 4,
        title: "Chicken Salad",
        description: "A fresh and healthy salad featuring tender cooked chicken breast, crisp vegetables, and a simple drizzle of olive oil.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
        cookTime: 15,
        ingredients: [
            "chicken breast",
            "lettuce",
            "tomato",
            "cucumber",
            "olive oil"
        ],
        instructions: [
            "Cook the chicken breast.",
            "Slice all vegetables.",
            "Mix everything together.",
            "Drizzle olive oil before serving."
        ]
    },
    {
        id: 5,
        title: "Pancakes",
        description: "Fluffy, golden-brown homemade pancakes that make for the perfect weekend breakfast, served warm with maple syrup.",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
        cookTime: 20,
        ingredients: [
            "flour",
            "egg",
            "milk",
            "butter",
            "baking powder"
        ],
        instructions: [
            "Mix all ingredients.",
            "Heat a pan.",
            "Pour batter into the pan.",
            "Flip when bubbles appear.",
            "Serve with syrup."
        ]
    },
    {
        id: 6,
        title: "Grilled Cheese Sandwich",
        description: "Golden-brown, butter-toasted bread with a warm, gooey, melted cheese center.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80",
        cookTime: 8,
        ingredients: [
            "bread",
            "cheese",
            "butter"
        ],
        instructions: [
            "Butter both slices of bread.",
            "Place cheese between the bread.",
            "Grill until golden brown."
        ]
    },
    {
        id: 7,
        title: "Tomato Soup",
        description: "A rich and comforting tomato soup blended to smooth perfection with onions, garlic, vegetable broth, and a splash of cream.",
        image: "https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&w=600&q=80",
        cookTime: 25,
        ingredients: [
            "tomato",
            "onion",
            "garlic",
            "vegetable broth",
            "cream"
        ],
        instructions: [
            "Cook onion and garlic.",
            "Add tomatoes.",
            "Pour in vegetable broth.",
            "Simmer for 20 minutes.",
            "Blend and add cream."
        ]
    },
    {
        id: 8,
        title: "Chicken Fried Noodles",
        description: "Savory egg noodles stir-fried with tender chicken breast, crisp carrots, cabbage, and a flavorful soy sauce glaze.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80",
        cookTime: 25,
        ingredients: [
            "egg noodles",
            "chicken breast",
            "soy sauce",
            "garlic",
            "carrot",
            "cabbage"
        ],
        instructions: [
            "Cook noodles.",
            "Cook chicken.",
            "Add vegetables.",
            "Mix noodles with soy sauce.",
            "Serve hot."
        ]
    },
    {
        id: 9,
        title: "Caesar Salad",
        description: "Crisp romaine lettuce tossed in creamy Caesar dressing, topped with crunchy croutons, parmesan cheese, and sliced grilled chicken.",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80",
        cookTime: 12,
        ingredients: [
            "romaine lettuce",
            "croutons",
            "parmesan cheese",
            "caesar dressing",
            "chicken breast"
        ],
        instructions: [
            "Grill and slice the chicken breast.",
            "Chop romaine lettuce into bite-sized pieces.",
            "Toss lettuce with Caesar dressing.",
            "Top with croutons, parmesan, and grilled chicken."
        ]
    },
    {
        id: 10,
        title: "Beef Tacos",
        description: "Crunchy taco shells loaded with seasoned ground beef, shredded cheddar cheese, crisp lettuce, and fresh tomatoes.",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80",
        cookTime: 18,
        ingredients: [
            "ground beef",
            "taco shells",
            "taco seasoning",
            "cheddar cheese",
            "lettuce",
            "tomato"
        ],
        instructions: [
            "Brown the ground beef in a skillet.",
            "Add taco seasoning and water, simmer for 5 minutes.",
            "Warm the taco shells in the oven.",
            "Assemble tacos with beef, cheese, lettuce, and tomatoes."
        ]
    },
    {
        id: 11,
        title: "French Toast",
        description: "Thick bread slices soaked in a rich cinnamon-spiced egg wash, pan-fried in butter and served with maple syrup.",
        image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=600&q=80",
        cookTime: 15,
        ingredients: [
            "bread slices",
            "egg",
            "milk",
            "cinnamon",
            "maple syrup",
            "butter"
        ],
        instructions: [
            "Whisk eggs, milk, and cinnamon in a shallow bowl.",
            "Dip bread slices into the egg mixture until soaked.",
            "Melt butter in a pan and fry bread until golden on both sides.",
            "Serve warm with maple syrup."
        ]
    },
    {
        id: 12,
        title: "Garlic Butter Shrimp",
        description: "Plump, juicy shrimp sautéed in a rich garlic butter sauce, finished with a squeeze of fresh lemon and parsley.",
        image: "https://images.unsplash.com/photo-1625938146369-adc83368bda7?auto=format&fit=crop&w=600&q=80",
        cookTime: 10,
        ingredients: [
            "shrimp",
            "garlic",
            "butter",
            "lemon juice",
            "parsley"
        ],
        instructions: [
            "Melt butter in a pan over medium heat.",
            "Add lots of minced garlic and sauté until fragrant.",
            "Add shrimp and cook until they turn pink.",
            "Squeeze lemon juice and garnish with chopped parsley."
        ]
    },
    {
        id: 13,
        title: "Mushroom Risotto",
        description: "A luxurious and creamy Italian classic, slowly simmered with Arborio rice, earthy mushrooms, and a splash of white wine.",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80",
        cookTime: 35,
        ingredients: [
            "arborio rice",
            "mushrooms",
            "onion",
            "vegetable broth",
            "parmesan cheese",
            "white wine"
        ],
        instructions: [
            "Sauté onions and mushrooms in a pot.",
            "Add arborio rice and toast for a minute.",
            "Pour in white wine and stir until absorbed.",
            "Gradually add warm broth one ladle at a time, stirring constantly until rice is creamy.",
            "Stir in parmesan cheese before serving."
        ]
    },
    {
        id: 14,
        title: "Chicken Curry",
        description: "A rich and aromatic curry cooked in coconut milk with tender chicken, potatoes, and carrots.",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80",
        cookTime: 30,
        ingredients: [
            "chicken breast",
            "curry powder",
            "coconut milk",
            "onion",
            "potato",
            "carrot"
        ],
        instructions: [
            "Sauté onions and chicken cubes until chicken turns white.",
            "Add curry powder and stir well.",
            "Pour in coconut milk and bring to a simmer.",
            "Add chopped potatoes and carrots, cook until tender."
        ]
    },
    {
        id: 15,
        title: "Margherita Pizza",
        description: "A classic thin-crust pizza topped with rich tomato sauce, melted mozzarella cheese, fresh basil leaves, and a drizzle of olive oil.",
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80",
        cookTime: 15,
        ingredients: [
            "pizza dough",
            "tomato sauce",
            "mozzarella cheese",
            "fresh basil",
            "olive oil"
        ],
        instructions: [
            "Roll out the pizza dough onto a baking sheet.",
            "Spread tomato sauce evenly over the dough.",
            "Top with shredded or sliced mozzarella cheese.",
            "Bake at high heat until crust is golden and cheese bubbles.",
            "Garnish with fresh basil leaves and a drizzle of olive oil."
        ]
    },
    {
        id: 16,
        title: "Beef Stir Fry",
        description: "Tender beef slices stir-fried with fresh broccoli and sweet bell peppers in a savory ginger-garlic soy sauce.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
        cookTime: 15,
        ingredients: [
            "beef slices",
            "broccoli",
            "bell pepper",
            "soy sauce",
            "ginger",
            "garlic"
        ],
        instructions: [
            "Sauté garlic and ginger in a hot wok.",
            "Add beef slices and cook until browned, then set aside.",
            "Stir-fry broccoli and bell peppers until tender-crisp.",
            "Return beef to the wok, pour soy sauce, and toss everything together."
        ]
    },
    {
        id: 17,
        title: "Avocado Toast",
        description: "Crispy toasted bread spread with creamy seasoned avocado, finished with a pinch of red chili flakes.",
        image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80",
        cookTime: 5,
        ingredients: [
            "bread",
            "avocado",
            "lemon juice",
            "salt",
            "black pepper",
            "chili flakes"
        ],
        instructions: [
            "Toast the bread until crispy.",
            "Mash the avocado with lemon juice, salt, and pepper.",
            "Spread the mashed avocado onto the toast.",
            "Sprinkle chili flakes on top."
        ]
    },
    {
        id: 18,
        title: "Chocolate Chip Cookies",
        description: "Homemade butter cookies that are crispy on the edges and soft in the middle, packed with rich chocolate chips.",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
        cookTime: 25,
        ingredients: [
            "flour",
            "butter",
            "sugar",
            "egg",
            "chocolate chips",
            "vanilla extract"
        ],
        instructions: [
            "Cream the butter and sugar together.",
            "Mix in the egg and vanilla extract.",
            "Gradually fold in flour and chocolate chips.",
            "Drop spoonfuls of dough onto a tray and bake for 10-12 minutes."
        ]
    },
    {
        id: 19,
        title: "Club Sandwich",
        description: "A triple-decker favorite stacked with sliced turkey breast, crispy bacon, fresh lettuce, tomatoes, and creamy mayo.",
        image: "https://images.unsplash.com/photo-1567234669013-216f9cb43bb8?auto=format&fit=crop&w=600&q=80",
        cookTime: 10,
        ingredients: [
            "bread slices",
            "turkey breast",
            "bacon",
            "lettuce",
            "tomato",
            "mayonnaise"
        ],
        instructions: [
            "Toast three slices of bread.",
            "Spread mayonnaise on the bread.",
            "Layer turkey, cooked bacon, lettuce, and tomato slices.",
            "Cut diagonally into triangles and secure with toothpicks."
        ]
    },
    {
        id: 20,
        title: "Banana Smoothie",
        description: "A creamy and naturally sweet blend of ripe banana, milk, yogurt, and a touch of honey.",
        image: "https://images.unsplash.com/photo-1571006682889-7f8f5f71e6ad?auto=format&fit=crop&w=600&q=80",
        cookTime: 5,
        ingredients: [
            "banana",
            "milk",
            "yogurt",
            "honey",
            "ice cubes"
        ],
        instructions: [
            "Peel and slice the banana.",
            "Put banana, milk, yogurt, and honey into a blender.",
            "Add ice cubes.",
            "Blend until completely smooth and creamy."
        ]
    }
];

export default recipes;