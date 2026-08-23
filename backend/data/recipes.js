const recipes = [
  {
    "title": "Pad Kra Pao Pork",
    "description": "Stir-fried pork with garlic, chili, and fresh basil.",
    "image": "https://thewoksoflife.com/wp-content/uploads/2016/08/pad-kra-pao-7-750x1011.jpg",
    "cookTime": 15,
    "ingredients": [
      { "name": "pork", "weight": 35 },
      { "name": "basil", "weight": 25 },
      { "name": "garlic", "weight": 15 },
      { "name": "chili", "weight": 15 },
      { "name": "soy sauce", "weight": 5 },
      { "name": "oyster sauce", "weight": 5 }
    ],
    "instructions": [
      "Pound 3 cloves garlic and 3-5 fresh red chilies in a mortar until coarsely crushed.",
      "Heat 1 tbsp vegetable oil in a wok over high heat. Add the pounded garlic and chili, stir-frying for 30 seconds until fragrant.",
      "Add 200g ground pork, breaking it apart with a spatula. Stir-fry for 2-3 minutes until no longer pink.",
      "Season with 1 tbsp oyster sauce, 1 tsp light soy sauce, 1 tsp dark soy sauce, and 1/2 tsp sugar. Stir well to coat the pork evenly.",
      "Turn off the heat, immediately add a generous handful of fresh holy basil leaves, and toss until slightly wilted. Serve hot over steam rice."
    ]
  },
  {
    "title": "Fried Rice with Egg",
    "description": "Simple and quick fried rice with egg and scallions.",
    "image": "https://www.allrecipes.com/thmb/GxHYGQD4Vh9BBu-EDlSv5XGBJNc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ALR-23298-egg-fried-rice-VAT-4x3-2closeup-ab653366830b41cc8d62627939ccc6c7.jpg",
    "cookTime": 15,
    "ingredients": [
      { "name": "rice", "weight": 35 },
      { "name": "egg", "weight": 30 },
      { "name": "green onion", "weight": 15 },
      { "name": "garlic", "weight": 12 },
      { "name": "soy sauce", "weight": 8 }
    ],
    "instructions": [
      "Heat 1.5 tbsp vegetable oil in a large skillet or wok over medium-high heat.",
      "Add 1 minced garlic clove and sauté for 20 seconds until lightly golden.",
      "Push garlic to the side, crack 2 eggs into the middle, and scramble gently until 80% set.",
      "Add 2 cups of cold day-old cooked rice, breaking up any clumps with your spatula.",
      "Drizzle 1 tbsp soy sauce and 1/2 tsp white pepper over the rice. Toss continuously on high heat for 2-3 minutes.",
      "Garnish with chopped green onions and remove from heat."
    ]
  },
  {
    "title": "Garlic Pork",
    "description": "Savory fried pork topped with crispy fried garlic.",
    "image": "https://www.cookingwithnart.com/wp-content/uploads/2022/04/Garlic-Pepper-Pork-%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B8%97%E0%B8%AD%E0%B8%94%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%97%E0%B8%B5%E0%B8%A2%E0%B8%A1%E0%B8%9E%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B9%84%E0%B8%97%E0%B8%A2.jpg",
    "cookTime": 20,
    "ingredients": [
      { "name": "pork", "weight": 35 },
      { "name": "garlic", "weight": 25 },
      { "name": "pepper", "weight": 20 },
      { "name": "oyster sauce", "weight": 12 },
      { "name": "soy sauce", "weight": 8 }
    ],
    "instructions": [
      "Marinate 250g sliced pork tenderloin with 1 tbsp oyster sauce, 1 tsp light soy sauce, and 1/2 tsp ground white pepper for 15 minutes.",
      "Coarsely chop 6-8 cloves of garlic.",
      "Heat 2 tbsp oil in a skillet over medium heat. Fry the minced garlic until golden brown and crispy (approx. 2 minutes). Scoop out half of the garlic for topping.",
      "In the same garlic-infused oil, add the marinated pork and stir-fry over high heat for 4-5 minutes until cooked through and slightly caramelized.",
      "Transfer pork to a plate and sprinkle the remaining crispy fried garlic over the top."
    ]
  },
  {
    "title": "Omelet Rice",
    "description": "Soft and fluffy Thai style omelet served over rice.",
    "image": "https://abountifulkitchen.com/wp-content/uploads/2023/08/Fried-Rice-Omelet-667x1000.jpg",
    "cookTime": 10,
    "ingredients": [
      { "name": "egg", "weight": 35 },
      { "name": "rice", "weight": 35 },
      { "name": "green onion", "weight": 15 },
      { "name": "fish sauce", "weight": 10 },
      { "name": "oil", "weight": 5 }
    ],
    "instructions": [
      "Crack 2 large eggs into a bowl. Add 1 tsp fish sauce, 1/2 tsp lime juice (for fluffiness), and chopped green onions.",
      "Vigorously whisk the egg mixture with a fork until bubbly and fully combined.",
      "Heat 1/2 cup of vegetable oil in a small wok or deep pan over high heat until smoking hot.",
      "Pour the egg mixture from a height of about 1 foot into the hot oil. It should puff up instantly.",
      "Flip after 30-45 seconds when bottom is golden and crispy. Fry another 20 seconds, drain excess oil, and lay on hot rice."
    ]
  },
  {
    "title": "Tom Yum Chicken",
    "description": "Classic Thai spicy and sour soup with tender chicken.",
    "image": "https://thai-foodie.com/wp-content/uploads/2025/02/chicken-tom-yum-soup-bowl-768x768.jpg",
    "cookTime": 25,
    "ingredients": [
      { "name": "chicken", "weight": 30 },
      { "name": "lemongrass", "weight": 18 },
      { "name": "galangal", "weight": 18 },
      { "name": "lime", "weight": 15 },
      { "name": "chili", "weight": 11 },
      { "name": "mushroom", "weight": 8 }
    ],
    "instructions": [
      "Bring 3 cups of water or chicken stock to a boil in a medium pot.",
      "Add 2 bruised lemongrass stalks (cut in 2-inch pieces), 4 slices galangal, and 4 torn kaffir lime leaves. Simmer for 3 minutes.",
      "Add 250g bite-sized chicken thighs and 1 cup quartered straw mushrooms. Boil for 7-10 minutes until chicken is cooked through.",
      "Season with 2 tbsp fish sauce and crushed bird's eye chilies.",
      "Turn off the heat before stirring in 2.5 tbsp fresh lime juice and chopped cilantro."
    ]
  },
  {
    "title": "Stir-Fried Morning Glory",
    "description": "Quick stir-fried morning glory with garlic and chilies.",
    "image": "https://www.ohmyveg.co.uk/wp-content/uploads/2026/01/Stir-Fried-Morning-Glory-1-768x768.webp",
    "cookTime": 10,
    "ingredients": [
      { "name": "morning glory", "weight": 35 },
      { "name": "soybean paste", "weight": 25 },
      { "name": "garlic", "weight": 15 },
      { "name": "chili", "weight": 15 },
      { "name": "oyster sauce", "weight": 10 }
    ],
    "instructions": [
      "Wash and cut 200g morning glory into 2-inch lengths.",
      "Place morning glory on a plate. Top directly with 4 crushed garlic cloves, 3 crushed chilies, 1 tbsp oyster sauce, 1 tsp soybean paste, and 1/2 tsp sugar.",
      "Heat 2 tbsp oil in a wok until extremely hot (smoking).",
      "Dump the entire plate of morning glory and seasonings into the wok at once.",
      "Stir-fry vigorously for only 30-45 seconds until wilted yet crunchy, then remove immediately from heat."
    ]
  },
  {
    "title": "Green Curry Chicken",
    "description": "Flavorful Thai green curry with chicken and coconut milk.",
    "image": "https://tse1.mm.bing.net/th/id/OIP.8R7U2oPMvnB5rgbga_XSSwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    "cookTime": 30,
    "ingredients": [
      { "name": "chicken", "weight": 30 },
      { "name": "green curry paste", "weight": 25 },
      { "name": "coconut milk", "weight": 20 },
      { "name": "eggplant", "weight": 15 },
      { "name": "basil", "weight": 10 }
    ],
    "instructions": [
      "Heat 1/2 cup thick coconut cream in a pot over medium heat until oil starts to separate.",
      "Add 2 tbsp green curry paste and fry for 2-3 minutes until fragrant.",
      "Add 300g sliced chicken breast/thighs and stir until coated and partially cooked.",
      "Pour in 1 cup coconut milk and 1/2 cup water. Bring to a gentle boil.",
      "Add 1 cup quartered Thai eggplants. Simmer for 8 minutes until tender.",
      "Season with 1.5 tbsp fish sauce and 1 tsp palm sugar. Turn off heat and stir in sweet basil leaves and sliced red chilies."
    ]
  },
  {
    "title": "Pad Thai Shrimp",
    "description": "Stir-fried rice noodles with shrimp, egg, and peanuts.",
    "image": "https://www.eatingwell.com/thmb/k-sKrjar7-Of2oe2Jpqn11XPcA8=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/EWL-shrimp-pad-thai-step-05-1190-87e6eec4f9ec48f288489d7f06ea01fc.jpg",
    "cookTime": 25,
    "ingredients": [
      { "name": "shrimp", "weight": 30 },
      { "name": "rice noodles", "weight": 25 },
      { "name": "tamarind sauce", "weight": 20 },
      { "name": "egg", "weight": 10 },
      { "name": "peanut", "weight": 8 },
      { "name": "bean sprouts", "weight": 7 }
    ],
    "instructions": [
      "Soak 150g dry flat rice noodles in warm water for 20-30 minutes until pliable; drain well.",
      "Heat 2 tbsp oil in a wok. Sear 6-8 peeled raw shrimp for 1-2 minutes until pink, then remove and set aside.",
      "In the same wok, add minced garlic and diced tofu. Push to side, crack an egg into the space and scramble.",
      "Add drained noodles and 3 tbsp Pad Thai sauce (tamarind paste, fish sauce, palm sugar). Toss vigorously until noodles absorb sauce and soften.",
      "Return shrimp to wok along with 1 cup fresh bean sprouts and chives. Toss for 1 minute and serve with crushed peanuts and lime."
    ]
  },
  {
    "title": "Chicken Teriyaki",
    "description": "Pan-seared chicken glazed with sweet teriyaki sauce.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1NXi74Eezk5YXCOPKEqOVS6ONkddylVcgAms65-BXa3O0xA1HFn1O9V-L&s=10",
    "cookTime": 20,
    "ingredients": [
      { "name": "chicken", "weight": 35 },
      { "name": "mirin", "weight": 20 },
      { "name": "soy sauce", "weight": 20 },
      { "name": "sugar", "weight": 18 },
      { "name": "sesame seeds", "weight": 7 }
    ],
    "instructions": [
      "Mix sauce ingredients: 2 tbsp soy sauce, 2 tbsp mirin, 1 tbsp sake (optional), and 1 tbsp sugar until dissolved.",
      "Pat dry 300g chicken thighs (skin-on preferred) and season lightly with salt.",
      "Heat 1 tsp oil in a pan over medium heat. Place chicken skin-side down and cook for 5-6 minutes until skin is crispy and golden.",
      "Flip chicken and cook for another 4 minutes. Pour off excess fat from pan.",
      "Pour teriyaki sauce into pan. Simmer over medium-low heat, spooning sauce over chicken until thickened into a glossy glaze. Slice and garnish with toasted sesame seeds."
    ]
  },
  {
    "title": "Spaghetti Carbonara",
    "description": "Creamy pasta with bacon, egg yolk, and parmesan.",
    "image": "https://images.services.kitchenstories.io/KlkUI3sABvsgQa-rU0vG780TzIM=/750x0/filters:quality(85)/images.kitchenstories.io/wagtailOriginalImages/R2568-photo-final-_0.jpg",
    "cookTime": 20,
    "ingredients": [
      { "name": "spaghetti", "weight": 30 },
      { "name": "bacon", "weight": 25 },
      { "name": "egg yolk", "weight": 20 },
      { "name": "parmesan", "weight": 18 },
      { "name": "black pepper", "weight": 7 }
    ],
    "instructions": [
      "Boil 100g spaghetti in salted boiling water until al dente. Reserve 1/2 cup pasta water before draining.",
      "In a bowl, whisk together 2 egg yolks, 1/3 cup finely grated Parmesan cheese, and 1/2 tsp freshly cracked black pepper.",
      "Fry 50g diced bacon/pancetta in a skillet over medium heat until crispy (approx 5 minutes). Remove pan from heat.",
      "Add warm pasta directly into the skillet with bacon fat. Let cool for 1 minute so eggs don't scramble.",
      "Pour in egg mixture while tossing pasta rapidly. Add 2-3 tbsp warm pasta water to create a silky, smooth sauce coating the noodles."
    ]
  },
  {
    "title": "Stir-Fried Mixed Vegetables",
    "description": "Healthy combination of fresh vegetables cooked in garlic sauce.",
    "image": "https://www.averiecooks.com/wp-content/uploads/2015/03/broccolistirfrytext1-650x973.jpg",
    "cookTime": 15,
    "ingredients": [
      { "name": "broccoli", "weight": 25 },
      { "name": "carrot", "weight": 20 },
      { "name": "mushroom", "weight": 20 },
      { "name": "garlic", "weight": 15 },
      { "name": "oyster sauce", "weight": 12 },
      { "name": "soy sauce", "weight": 8 }
    ],
    "instructions": [
      "Cut broccoli florets, carrots, and mushrooms into uniform bite-sized pieces.",
      "Blanch broccoli and carrots in boiling water for 1 minute, then plunge in cold water to keep color crisp.",
      "Heat 1 tbsp oil in wok over medium-high heat. Sauté 2 minced garlic cloves for 30 seconds.",
      "Add mushrooms and stir-fry for 1 minute. Add blanched vegetables.",
      "Season with 1.5 tbsp oyster sauce, 1 tsp soy sauce, and 2 tbsp water or broth. Stir-fry rapidly for 2 minutes until vegetables are glossy."
    ]
  },
  {
    "title": "Pork Pepper Garlic Rice",
    "description": "Stir-fried pork with heavy garlic and black pepper sauce.",
    "image": "https://www.arise-app.com/images/dishes/en/stirfried-pork-with-garlic-and-pepper-on-rice-1nw16l.webp",
    "cookTime": 15,
    "ingredients": [
      { "name": "pork", "weight": 30 },
      { "name": "rice", "weight": 25 },
      { "name": "garlic", "weight": 20 },
      { "name": "black pepper", "weight": 15 },
      { "name": "soy sauce", "weight": 10 }
    ],
    "instructions": [
      "Finely mince 5 cloves of garlic and coarsely crush 1 tsp whole black peppercorns.",
      "Heat 1.5 tbsp oil in a skillet. Fry garlic and pepper over medium heat until aromatic.",
      "Add 200g thinly sliced pork shoulder or loin. Raise heat to high and stir-fry for 3-4 minutes.",
      "Add 1 tbsp soy sauce, 1 tsp oyster sauce, and 1/2 tsp dark soy sauce for color.",
      "Stir constantly until pork is well coated and sauce reduces slightly. Serve piping hot over warm jasmine rice."
    ]
  },
  {
    "title": "Chicken Noodle Soup",
    "description": "Warm and soothing broth with rice noodles and tender chicken.",
    "image": "https://www.recipetineats.com/tachyon/2017/05/Chicken-Noodle-Soup-from-scratch_3.jpg?resize=900%2C1260&zoom=0.72",
    "cookTime": 30,
    "ingredients": [
      { "name": "chicken", "weight": 30 },
      { "name": "rice noodles", "weight": 25 },
      { "name": "chicken broth", "weight": 25 },
      { "name": "garlic", "weight": 10 },
      { "name": "green onion", "weight": 10 }
    ],
    "instructions": [
      "Boil 4 cups chicken broth with 2 smashed garlic cloves and a slice of ginger for 10 minutes.",
      "Add 200g chicken breast to broth. Simmer on low for 12-15 minutes until cooked. Remove chicken, shred, and set aside.",
      "Soak and cook rice noodles in a separate pot of boiling water according to package instructions (approx 3-5 mins); drain well.",
      "Divide cooked noodles into bowls, top with shredded chicken, and ladle boiling hot broth over top.",
      "Garnish with sliced green onion, cilantro, and crispy fried garlic."
    ]
  },
  {
    "title": "Boiled Egg Salad",
    "description": "Simple boiled egg salad with lettuce and light dressing.",
    "image": "https://thatgirlcookshealthy.com/wp-content/uploads/2020/05/Egg-leafy-green-salad-723x1024.jpg",
    "cookTime": 15,
    "ingredients": [
      { "name": "egg", "weight": 35 },
      { "name": "salad dressing", "weight": 25 },
      { "name": "lettuce", "weight": 18 },
      { "name": "tomato", "weight": 11 },
      { "name": "cucumber", "weight": 11 }
    ],
    "instructions": [
      "Bring water to a rolling boil. Carefully lower 2 eggs into pot and boil for 8 minutes for tender yolks.",
      "Transfer eggs immediately into an ice bath for 3 minutes, then peel carefully and quarter.",
      "Wash and chop lettuce leaves, slice 1 tomato, and slice 1/2 cucumber.",
      "Arrange fresh vegetables in a salad bowl and nestle boiled egg quarters on top.",
      "Drizzle with your choice of salad dressing right before serving."
    ]
  },
  {
    "title": "Sweet and Sour Pork",
    "description": "Pork cooked with pineapple, bell peppers, and sweet sour sauce.",
    "image": "https://www.dinneratthezoo.com/wp-content/uploads/2021/01/sweet-and-sour-pork-4.jpg",
    "cookTime": 25,
    "ingredients": [
      { "name": "pork", "weight": 35 },
      { "name": "ketchup", "weight": 20 },
      { "name": "pineapple", "weight": 15 },
      { "name": "cucumber", "weight": 12 },
      { "name": "tomato", "weight": 10 },
      { "name": "sugar", "weight": 8 }
    ],
    "instructions": [
      "Mix sauce: 3 tbsp ketchup, 1 tbsp rice vinegar, 1.5 tbsp sugar, 1 tsp soy sauce, and 2 tbsp water.",
      "Cut 200g pork shoulder into bite-sized cubes. Coat lightly in cornstarch and pan-fry in 2 tbsp oil until golden (5-6 mins); set aside.",
      "In same pan, stir-fry cucumber chunks, tomato wedges, and pineapple chunks for 2 minutes.",
      "Pour sauce mixture into pan and bring to a simmer until thickened.",
      "Toss fried pork back into pan to glaze evenly, then serve immediately."
    ]
  },
  {
    "title": "Stir-Fried Cabbage with Fish Sauce",
    "description": "Crispy cabbage tossed quickly in fish sauce and garlic.",
    "image": "https://hot-thai-kitchen.com/wp-content/uploads/2018/09/cabbage-fish-sauce-blog-720x540.jpg",
    "cookTime": 10,
    "ingredients": [
      { "name": "cabbage", "weight": 40 },
      { "name": "fish sauce", "weight": 30 },
      { "name": "garlic", "weight": 20 },
      { "name": "oil", "weight": 10 }
    ],
    "instructions": [
      "Tear 200g green cabbage into bite-sized bite pieces; wash and dry thoroughly.",
      "Heat 2 tbsp oil in a wok over high heat. Add 3 crushed garlic cloves and fry until light gold.",
      "Add cabbage to wok without stirring for 30 seconds to allow slight charred sear on leaves.",
      "Drizzle 1.5 tbsp fish sauce around the hot edges/rim of the wok (it will sizzle loudly and caramelize).",
      "Stir-fry rapidly for 1 minute until cabbage is tender-crisp. Transfer to plate."
    ]
  },
  {
    "title": "Clear Soup with Tofu and Pork",
    "description": "Comforting light soup with egg tofu and minced pork.",
    "image": "https://thumbs.dreamstime.com/b/clear-soup-egg-tofu-minced-pork-thai-food-185468727.jpg?w=768",
    "cookTime": 20,
    "ingredients": [
      { "name": "egg tofu", "weight": 30 },
      { "name": "minced pork", "weight": 30 },
      { "name": "water", "weight": 20 },
      { "name": "celery", "weight": 12 },
      { "name": "soy sauce", "weight": 8 }
    ],
    "instructions": [
      "Season 150g minced pork with 1 tsp soy sauce and 1/4 tsp ground white pepper.",
      "Bring 3 cups water to a boil in a pot. Add 1 bouillon cube or 1 tsp light soy sauce.",
      "Pinch minced pork into small meatball shapes and gently drop into boiling soup.",
      "Slice 1 tube egg tofu into 1/2-inch thick rounds. Carefully add tofu rounds once meat floats.",
      "Simmer for 3 minutes without stirring roughly. Turn off heat and garnish with chopped celery/coriander."
    ]
  },
  {
    "title": "Grilled Pork Skewers",
    "description": "Sweet marinated pork skewers grilled over heat.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdWJUTOgibRa69qj5yLqBfKeJcvAokpk6qrtybBmzMJw&s=10",
    "cookTime": 30,
    "ingredients": [
      { "name": "pork", "weight": 35 },
      { "name": "coconut milk", "weight": 20 },
      { "name": "sugar", "weight": 20 },
      { "name": "garlic", "weight": 15 },
      { "name": "soy sauce", "weight": 10 }
    ],
    "instructions": [
      "Slice 300g pork shoulder into thin strips.",
      "Pound garlic, coriander roots, and pepper. Mix with 2 tbsp coconut milk, 1 tbsp palm sugar, 1 tbsp soy sauce, and 1 tbsp oyster sauce.",
      "Marinate pork in mixture for at least 30 minutes (or overnight in fridge).",
      "Thread pork onto bamboo skewers (pre-soaked in water for 20 minutes).",
      "Grill over medium grill heat or in grill pan for 3-4 minutes per side, basting with remaining coconut milk marinade until charred and cooked."
    ]
  },
  {
    "title": "Spicy Beef Salad",
    "description": "Grilled beef tossed with lime, chili, and herbs.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTOCdIfZ9ntvan7v9Lirgujb8iKB46wM8e-due_82jkg&s=10",
    "cookTime": 20,
    "ingredients": [
      { "name": "beef", "weight": 35 },
      { "name": "lime", "weight": 20 },
      { "name": "fish sauce", "weight": 15 },
      { "name": "chili powder", "weight": 12 },
      { "name": "mint", "weight": 10 },
      { "name": "onion", "weight": 8 }
    ],
    "instructions": [
      "Season 250g sirloin steak with salt and pepper. Grill on high heat for 3-4 minutes per side for medium-rare. Rest for 5 minutes, then slice thinly.",
      "In a bowl, mix dressing: 2 tbsp lime juice, 1.5 tbsp fish sauce, 1 tsp chili flakes, and 1 tsp toasted rice powder (optional).",
      "Add sliced beef, thinly sliced red onion, and sliced cucumber into bowl.",
      "Toss gently to combine with dressing.",
      "Fold in fresh mint leaves and cilantro right before serving."
    ]
  },
  {
    "title": "Chicken Fried Rice",
    "description": "Fried rice with chicken, carrot, and sweet peas.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD4M7W8UBb6RNbzynu0FCRSkyZbUQXBkCeq1YdQB-UPA&s=10",
    "cookTime": 15,
    "ingredients": [
      { "name": "rice", "weight": 35 },
      { "name": "chicken", "weight": 30 },
      { "name": "egg", "weight": 15 },
      { "name": "carrot", "weight": 12 },
      { "name": "soy sauce", "weight": 8 }
    ],
    "instructions": [
      "Heat 1.5 tbsp oil in a wok. Add 150g diced chicken breast and stir-fry for 3 minutes until fully cooked.",
      "Push chicken to side, crack 1 egg into center, and scramble gently.",
      "Add 1/3 cup finely diced carrots and peas; stir-fry for 1 minute.",
      "Add 2 cups cold cooked rice. Drizzle with 1 tbsp soy sauce and 1 tsp oyster sauce.",
      "Stir-fry over high heat for 2-3 minutes until rice granules are hot and evenly coated."
    ]
  },
  {
    "title": "Steamed Fish with Soy Sauce",
    "description": "Fresh fish fillet steamed with ginger and soy sauce.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_5AampyIp2q-hwUif6fKmacc-bn4YOX0IwVebt3hwhNSQeCghGY2xd4o&s=10",
    "cookTime": 20,
    "ingredients": [
      { "name": "fish fillet", "weight": 35 },
      { "name": "soy sauce", "weight": 25 },
      { "name": "ginger", "weight": 20 },
      { "name": "green onion", "weight": 12 },
      { "name": "sesame oil", "weight": 8 }
    ],
    "instructions": [
      "Place 250g white fish fillet on a heatproof dish. Top with julienned ginger.",
      "Steam over boiling water for 10-12 minutes until fish flakes easily with a fork.",
      "Discard drained fish liquid. Scatter julienned green onions over steamed fish.",
      "Heat 1 tbsp soy sauce, 1/2 tsp sugar, and 1 tbsp hot sesame oil/vegetable oil in a small pan until sizzling.",
      "Pour hot oil-soy mixture directly over green onions and fish to release aromas."
    ]
  },
  {
    "title": "Kimchi Fried Rice",
    "description": "Spicy Korean fried rice mixed with kimchi and egg.",
    "image": "https://cdn.apartmenttherapy.info/image/upload/v1702930388/k/Photo/Recipes/2023-12-kimchi-fried-rice/kimchi-fried-rice-197.jpg",
    "cookTime": 15,
    "ingredients": [
      { "name": "kimchi", "weight": 25 },
      { "name": "rice", "weight": 25 },
      { "name": "gochujang", "weight": 20 },
      { "name": "pork", "weight": 15 },
      { "name": "egg", "weight": 10 },
      { "name": "sesame oil", "weight": 5 }
    ],
    "instructions": [
      "Chop 3/4 cup fermented kimchi into bite-sized pieces.",
      "Heat 1 tbsp oil in skillet. Stir-fry 80g diced pork belly/pork for 2-3 minutes until crisp.",
      "Add kimchi and 1 tbsp Gochujang (Korean chili paste). Stir-fry for 2 minutes.",
      "Add 2 cups cold cooked rice and 2 tbsp kimchi juice. Toss thoroughly on high heat until color is uniform.",
      "Drizzle with 1 tsp sesame oil. Top with a sunny-side-up fried egg and toasted seaweed."
    ]
  },
  {
    "title": "Spaghetti Bolognaise",
    "description": "Classic pasta with rich minced beef and tomato sauce.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzQwdsBSKaxEQhGxcMBHtxFO_5FwHZ4EsDAM03SPFXWQ&s=10",
    "cookTime": 35,
    "ingredients": [
      { "name": "minced beef", "weight": 30 },
      { "name": "spaghetti", "weight": 25 },
      { "name": "tomato sauce", "weight": 25 },
      { "name": "onion", "weight": 12 },
      { "name": "garlic", "weight": 8 }
    ],
    "instructions": [
      "Boil 150g spaghetti in salted water until al dente; drain.",
      "Heat 1 tbsp olive oil in saucepan. Add diced onion and 2 minced garlic cloves, cooking for 3 minutes until soft.",
      "Add 200g ground beef, breaking it apart until brown (approx 5-6 minutes). Drain excess grease.",
      "Pour in 1.5 cups tomato sauce/canned crushed tomatoes. Add dried oregano, salt, and pepper.",
      "Simmer sauce on low heat for 15-20 minutes. Serve hot over cooked spaghetti with grated cheese."
    ]
  },
  {
    "title": "Thai Omelet with Minced Pork",
    "description": "Fluffy fried egg stuffed with savory minced pork.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMgiSEW4ZAX33fDiMggwMkEZhe-6j-p2DJ2z6kYUPXtA&s=10",
    "cookTime": 15,
    "ingredients": [
      { "name": "egg", "weight": 40 },
      { "name": "minced pork", "weight": 35 },
      { "name": "fish sauce", "weight": 15 },
      { "name": "oil", "weight": 10 }
    ],
    "instructions": [
      "Whisk 2 large eggs, 80g raw minced pork, 1 tsp fish sauce, and 1/2 tsp cornstarch (optional) in a bowl until pork breaks up.",
      "Heat 1/2 cup cooking oil in a small pan or wok until high heat.",
      "Pour egg mixture in center. Lower heat to medium-high.",
      "Cook for 1.5-2 minutes until bottom is golden brown and crispy.",
      "Flip carefully and cook for another 1-2 minutes until pork inside is completely cooked through. Drain oil."
    ]
  },
  {
    "title": "Crispy Pork Kra Pao",
    "description": "Crispy pork belly stir-fried with basil and chili.",
    "image": "https://img.wongnai.com/p/1920x0/2021/01/17/c95146b336274b0283b92b6943d289d8.jpg",
    "cookTime": 20,
    "ingredients": [
      { "name": "crispy pork belly", "weight": 35 },
      { "name": "basil", "weight": 25 },
      { "name": "garlic", "weight": 15 },
      { "name": "chili", "weight": 15 },
      { "name": "oyster sauce", "weight": 10 }
    ],
    "instructions": [
      "Slice 200g pre-cooked crispy pork belly into thick bite-sized chunks.",
      "Pound 3 cloves garlic and 4 chilies in a mortar.",
      "Heat 1 tbsp oil in a wok over medium heat. Sauté crushed garlic and chili for 30 seconds.",
      "Add crispy pork belly, 1 tbsp oyster sauce, 1 tsp light soy sauce, and 1/2 tsp sugar. Stir-fry rapidly on high heat for 1 minute.",
      "Turn off heat, throw in fresh holy basil leaves, toss quickly, and serve immediately to keep pork crispy."
    ]
  },
  {
    "title": "Tuna Salad Sandwich",
    "description": "Simple sandwich filled with tuna, mayo, and lettuce.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHS9R8rs_Ia9m1MNrDBYk3z3o17KpdDv24D41XGvchZA&s=10",
    "cookTime": 10,
    "ingredients": [
      { "name": "canned tuna", "weight": 35 },
      { "name": "bread", "weight": 25 },
      { "name": "mayonnaise", "weight": 20 },
      { "name": "lettuce", "weight": 10 },
      { "name": "cucumber", "weight": 10 }
    ],
    "instructions": [
      "Drain liquid completely from 1 can of tuna.",
      "In a bowl, combine drained tuna, 2 tbsp mayonnaise, 1/4 tsp black pepper, and 1 tsp lemon juice (optional). Mix with a fork.",
      "Toast 2 slices of sandwich bread light golden brown.",
      "Layer lettuce leaf and thin cucumber slices on one slice of bread.",
      "Spread tuna mixture evenly on top, close with second bread slice, and cut diagonally."
    ]
  },
  {
    "title": "French Fries",
    "description": "Crispy deep-fried potato sticks salted to perfection.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBAVVLERgIT--u_TmSoMzTb5DfRpLwp8-cnvun0dT-Yw&s=10",
    "cookTime": 15,
    "ingredients": [
      { "name": "potato", "weight": 60 },
      { "name": "oil", "weight": 25 },
      { "name": "salt", "weight": 15 }
    ],
    "instructions": [
      "Peel 2 large russet potatoes and slice into 1/4-inch uniform sticks.",
      "Soak potato sticks in cold water for 20 minutes to remove starch, then dry thoroughly with paper towels.",
      "First Fry: Heat oil to 160°C (325°F). Fry potatoes for 4-5 minutes until cooked but pale. Drain and cool 10 mins.",
      "Second Fry: Raise oil heat to 190°C (375°F). Fry again for 2-3 minutes until golden and crispy.",
      "Drain on paper towels and toss immediately with fine sea salt."
    ]
  },
  {
    "title": "Miso Soup",
    "description": "Traditional Japanese broth with tofu and seaweed.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-x-LIsthaawajpo8EqIpSy3EXEgC6Id5RyN-qSlSp9w&s=10",
    "cookTime": 15,
    "ingredients": [
      { "name": "miso paste", "weight": 30 },
      { "name": "dashi stock", "weight": 25 },
      { "name": "tofu", "weight": 20 },
      { "name": "seaweed", "weight": 15 },
      { "name": "green onion", "weight": 10 }
    ],
    "instructions": [
      "Bring 2 cups water and 1 tsp dashi granules to a gentle simmer in a saucepan.",
      "Add 1/2 cup diced silken tofu and 1 tbsp dried wakame seaweed. Simmer for 2 minutes.",
      "Place 1.5 tbsp miso paste in a ladle, submerge partially in broth, and whisk with chopsticks to dissolve completely without clumping.",
      "Turn off heat immediately before boiling (boiling destroys miso flavor).",
      "Ladle into small bowls and sprinkle with chopped green onions."
    ]
  },
  {
    "title": "Boiled Chicken Rice (Khao Man Gai)",
    "description": "Tender poached chicken served over seasoned rice.",
    "image": "https://www.allrecipes.com/thmb/dInTiw4LBN4FfnAJG6-mDE4RpLA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/3572007-5ab08518c35e464bb04fd7dfc535ee47.jpg",
    "cookTime": 45,
    "ingredients": [
      { "name": "chicken", "weight": 35 },
      { "name": "rice", "weight": 25 },
      { "name": "soybean sauce", "weight": 20 },
      { "name": "garlic", "weight": 10 },
      { "name": "ginger", "weight": 10 }
    ],
    "instructions": [
      "Poach 1 whole chicken leg/thigh in 4 cups salted water with ginger slices and garlic for 25-30 minutes; reserve broth.",
      "In a rice cooker, sauté 1 tbsp minced garlic and ginger in chicken fat/oil until fragrant. Add 1 cup washed jasmine rice and stir.",
      "Pour chicken broth into rice cooker to normal level and cook rice.",
      "Make sauce: mix 2 tbsp fermented soybean paste, 1 tbsp soy sauce, 1 tbsp chopped ginger, 1 tsp chili, 1 tsp sugar, and lime juice.",
      "Slice cooked chicken, place over fragrant rice, and serve with cucumber slices and sauce."
    ]
  },
  {
    "title": "Grilled Cheese Sandwich",
    "description": "Toasted bread with melted cheddar and mozzarella.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-6H0ksuFUGVZ1gJHhtO-HsL7eq5YVGjWlGdGR8Ciz5A&s=10",
    "cookTime": 10,
    "ingredients": [
      { "name": "cheddar cheese", "weight": 40 },
      { "name": "bread", "weight": 35 },
      { "name": "butter", "weight": 25 }
    ],
    "instructions": [
      "Spread 1/2 tbsp softened butter evenly on one side of each slice of bread.",
      "Place one slice buttered-side down in a non-stick skillet over low-medium heat.",
      "Top with 2 slices of cheddar cheese (or mozzarella blend). Cover with second bread slice, buttered-side up.",
      "Cook for 3-4 minutes until bottom is golden brown.",
      "Flip carefully and cook another 3 minutes, pressing down gently until cheese is completely melted and gooey."
    ]
  },
  {
    "title": "Stir-Fried Broccoli with Shrimp",
    "description": "Fresh broccoli florets stir-fried with juicy shrimp.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk_37HinM6JJWkCfeHjcGxOPazHqsVcQfNA3UVGIsdDA&s=10",
    "cookTime": 15,
    "ingredients": [
      { "name": "shrimp", "weight": 35 },
      { "name": "broccoli", "weight": 30 },
      { "name": "oyster sauce", "weight": 15 },
      { "name": "garlic", "weight": 12 },
      { "name": "oil", "weight": 8 }
    ],
    "instructions": [
      "Cut 1 head broccoli into bite-sized florets. Blanch in salted boiling water for 1.5 minutes, then drain.",
      "Heat 1.5 tbsp oil in wok over medium-high heat. Add 2 minced garlic cloves and sauté for 20 seconds.",
      "Add 8-10 peeled shrimp and stir-fry until pink (approx 2 minutes).",
      "Add blanched broccoli, 1.5 tbsp oyster sauce, 1 tsp soy sauce, and 2 tbsp water.",
      "Toss everything together over high heat for 1 minute until sauce coats evenly."
    ]
  },
  {
    "title": "Pork Porridge",
    "description": "Warm rice porridge with savory minced pork balls.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcv5AEGv_Hzq2IdV2vmLYfiGvA4fhjxC-V57JEY4cUUw&s=10",
    "cookTime": 25,
    "ingredients": [
      { "name": "rice", "weight": 35 },
      { "name": "minced pork", "weight": 30 },
      { "name": "ginger", "weight": 15 },
      { "name": "green onion", "weight": 12 },
      { "name": "soy sauce", "weight": 8 }
    ],
    "instructions": [
      "Season 150g minced pork with 1 tsp soy sauce, pepper, and 1/2 tsp cornstarch.",
      "Boil 1 cup cooked jasmine rice with 3 cups water/stock over medium heat, stirring frequently until grains break down into soft porridge (15 mins).",
      "Pinch minced pork into small meatball shapes and drop directly into simmering porridge.",
      "Cook for 5-7 minutes until pork balls are cooked through.",
      "Season porridge with 1 tbsp soy sauce. Serve garnished with matchstick ginger, chopped green onions, and white pepper."
    ]
  },
  {
    "title": "Scrambled Eggs",
    "description": "Soft and creamy scrambled eggs cooked with butter.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2qA9Y6zFKrPUlR9cBF1CiB6OoxG8cON02EsWg1CKXlA&s=10",
    "cookTime": 10,
    "ingredients": [
      { "name": "egg", "weight": 40 },
      { "name": "butter", "weight": 25 },
      { "name": "milk", "weight": 20 },
      { "name": "salt", "weight": 8 },
      { "name": "black pepper", "weight": 7 }
    ],
    "instructions": [
      "Whisk 3 large eggs, 1 tbsp milk, and a pinch of salt together in a bowl until fully combined.",
      "Melt 1 tbsp butter in a non-stick skillet over medium-low heat.",
      "Pour in egg mixture. Let set for 20 seconds.",
      "Using a silicone spatula, gently sweep eggs across pan to create soft curds.",
      "Remove from heat while still slightly wet and soft (they continue cooking off heat). Season with fresh black pepper."
    ]
  },
  {
    "title": "Honey Glazed Chicken Wings",
    "description": "Baked chicken wings coated in sweet honey soy glaze.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8n7U4p9_vqlBZMfXz3KTVf-FG1kgvVSSPnhAdjQfpmw&s=10",
    "cookTime": 35,
    "ingredients": [
      { "name": "chicken wings", "weight": 35 },
      { "name": "honey", "weight": 25 },
      { "name": "soy sauce", "weight": 20 },
      { "name": "garlic", "weight": 12 },
      { "name": "butter", "weight": 8 }
    ],
    "instructions": [
      "Pat 400g chicken wings dry. Season with salt and pepper. Bake at 200°C (400°F) for 25-30 minutes, flipping halfway until crispy.",
      "While wings bake, melt 1 tbsp butter in saucepan over medium heat.",
      "Add 2 minced garlic cloves, 3 tbsp honey, and 2 tbsp soy sauce. Simmer for 2-3 minutes until thickened into a sticky glaze.",
      "Transfer hot baked wings into saucepan or bowl.",
      "Toss wings thoroughly until fully coated in sticky honey glaze."
    ]
  },
  {
    "title": "Beef Stir-Fry with Oyster Sauce",
    "description": "Tender beef slices cooked with onion and oyster sauce.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEUq_yx5WUp88tNB1ByhWI3w-H2_-m5tiIwaMZ9ImbwzOjCNEEhRa62qIH&s=10",
    "cookTime": 15,
    "ingredients": [
      { "name": "beef", "weight": 35 },
      { "name": "oyster sauce", "weight": 25 },
      { "name": "onion", "weight": 18 },
      { "name": "garlic", "weight": 12 },
      { "name": "green onion", "weight": 10 }
    ],
    "instructions": [
      "Thinly slice 250g flank steak against grain. Marinate with 1 tsp cornstarch, 1 tsp soy sauce, and 1 tsp oil for 10 minutes.",
      "Heat 1.5 tbsp oil in wok over high heat. Sauté 2 crushed garlic cloves and sliced onion for 1 minute.",
      "Add marinated beef in a single layer. Let sear for 1 minute without moving.",
      "Stir-fry beef on high heat for another 1-2 minutes. Add 2 tbsp oyster sauce and 1/2 tsp sugar.",
      "Toss with green onion segments for 30 seconds and serve hot."
    ]
  },
  {
    "title": "Spicy Glass Noodle Salad",
    "description": "Glass noodles with minced pork, shrimp, and spicy lime dressing.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRZm_Gr2qlIfgf07nZeDlVfL5FTr79B9F-VUuharw4IA&s=10",
    "cookTime": 20,
    "ingredients": [
      { "name": "glass noodles", "weight": 30 },
      { "name": "lime", "weight": 20 },
      { "name": "minced pork", "weight": 18 },
      { "name": "shrimp", "weight": 17 },
      { "name": "chili", "weight": 10 },
      { "name": "celery", "weight": 5 }
    ],
    "instructions": [
      "Soak 100g glass noodles in warm water for 10 minutes, cut into shorter strands, and boil for 2 minutes; drain.",
      "Boil 80g minced pork and 4-6 peeled shrimp in a small pot of water until cooked; drain.",
      "In a large bowl, whisk dressing: 2.5 tbsp lime juice, 2 tbsp fish sauce, 1 tsp sugar, and chopped red chilies.",
      "Add warm noodles, pork, shrimp, sliced onions, and Chinese celery to the dressing.",
      "Toss thoroughly and serve immediately at room temperature."
    ]
  },
  {
    "title": "Fried Chicken Wings",
    "description": "Crispy deep-fried marinated chicken wings.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyg8dzLg_Wb0zZPsx4l8lWUVquBqoJu1Qv6jJs1S6GNA&s=10",
    "cookTime": 25,
    "ingredients": [
      { "name": "chicken wings", "weight": 35 },
      { "name": "flour", "weight": 25 },
      { "name": "fish sauce", "weight": 18 },
      { "name": "oil", "weight": 12 },
      { "name": "pepper", "weight": 10 }
    ],
    "instructions": [
      "Marinate 400g chicken wings with 1.5 tbsp fish sauce and 1/2 tsp ground white pepper for 20 minutes.",
      "Dust wings lightly with 2 tbsp rice flour or crispy frying flour until thinly coated.",
      "Heat 2 inches of oil in a deep skillet over medium heat (approx 170°C / 340°F).",
      "Fry wings in batches for 10-12 minutes, turning occasionally until deep golden brown and cooked through.",
      "Drain on a wire rack and serve crisp."
    ]
  },
  {
    "title": "Tomato Egg Stir-Fry",
    "description": "Classic Chinese sweet and savory tomato scrambled egg.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPwG05Qf9ILSIbsgFtyW9rXroguQeDRY26TOFf5iZ8VQ&s=10",
    "cookTime": 15,
    "ingredients": [
      { "name": "egg", "weight": 35 },
      { "name": "tomato", "weight": 35 },
      { "name": "green onion", "weight": 15 },
      { "name": "sugar", "weight": 10 },
      { "name": "salt", "weight": 5 }
    ],
    "instructions": [
      "Beat 3 eggs with a pinch of salt. Cut 2 medium tomatoes into wedges.",
      "Heat 1.5 tbsp oil in pan over medium heat. Add eggs, soft scramble until 80% set, then transfer out.",
      "In same pan, add another 1 tsp oil and cook tomato wedges for 2-3 minutes until soft and juicy.",
      "Add 1 tbsp ketchup, 1 tsp sugar, and 2 tbsp water. Simmer until sauce forms.",
      "Fold scrambled eggs back into tomatoes, top with chopped green onion, and toss gently."
    ]
  },
  {
    "title": "Chicken Massaman Curry",
    "description": "Rich curry with tender chicken, potato, and peanuts.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsTTNz7PWFPCDHdhPOxUwtX3SVD7z76dm-it9C2KdRWg&s=10",
    "cookTime": 40,
    "ingredients": [
      { "name": "chicken", "weight": 30 },
      { "name": "massaman paste", "weight": 25 },
      { "name": "coconut milk", "weight": 20 },
      { "name": "potato", "weight": 12 },
      { "name": "peanut", "weight": 8 },
      { "name": "onion", "weight": 5 }
    ],
    "instructions": [
      "Fry 2 tbsp Massaman curry paste in 1/2 cup thick coconut milk over medium heat until fragrant and oil splits.",
      "Add 300g chicken thigh chunks and stir-fry until surfaces are opaque.",
      "Add 1 cup remaining coconut milk, 1/2 cup water, 1 peeled potato (cut into chunks), and 1/2 chopped onion.",
      "Simmer covered on low heat for 20-25 minutes until chicken and potatoes are tender.",
      "Season with 1.5 tbsp tamarind paste, 1 tbsp palm sugar, and 1 tbsp fish sauce. Stir in 2 tbsp roasted peanuts."
    ]
  },
  {
    "title": "Pork Rib Soup",
    "description": "Clear broth simmered with tender pork ribs and radish.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMh14gMI1_IBDf60n90C9kX50l8JgJ1GAmW1Yr3BZzzQ&s=10",
    "cookTime": 50,
    "ingredients": [
      { "name": "pork ribs", "weight": 35 },
      { "name": "radish", "weight": 25 },
      { "name": "garlic", "weight": 15 },
      { "name": "coriander root", "weight": 15 },
      { "name": "pepper", "weight": 10 }
    ],
    "instructions": [
      "Blanch 300g pork ribs in boiling water for 3 minutes to remove impurities, then drain and rinse.",
      "In a soup pot, bring 5 cups water to boil with 3 garlic cloves, 1 coriander root, and 1/2 tsp white peppercorns.",
      "Add blanched pork ribs. Cover and simmer on low heat for 30 minutes, skimming scum from surface.",
      "Add 1 cup peeled, sliced daikon radish. Simmer another 15 minutes until radish is translucent and ribs are tender.",
      "Season with 1.5 tbsp soy sauce or salt. Garnish with cilantro."
    ]
  },
  {
    "title": "Steamed Egg (Chawanmushi)",
    "description": "Silky smooth Japanese style steamed egg custard.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT06rupGlZ_4eSRN_bdzslbSYfeqhEdTu5XYwHQSIQyTw&s=10",
    "cookTime": 20,
    "ingredients": [
      { "name": "egg", "weight": 35 },
      { "name": "dashi stock", "weight": 25 },
      { "name": "crab stick", "weight": 18 },
      { "name": "water", "weight": 12 },
      { "name": "soy sauce", "weight": 10 }
    ],
    "instructions": [
      "Gently whisk 2 eggs with 1 cup warm dashi stock, 1 tsp light soy sauce, and 1/2 tsp mirin. Avoid creating bubbles.",
      "Pass egg mixture through a fine-mesh sieve twice into two heatproof ramekins or cups.",
      "Drop pieces of crab stick or mushroom into each cup. Cover ramekins tightly with aluminum foil.",
      "Place in steamer over low heat (water simmering, not boiling wildly) for 12-15 minutes.",
      "Check with a toothpick; it should come out clean and top should be set and silky."
    ]
  },
  {
    "title": "Stir-Fried Pumpkin with Egg",
    "description": "Sweet pumpkin stir-fried with eggs and minced pork.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg5DEMQbMfUgwHuDsCbBdLV6pqoeL23P6t6VDlGGUzww&s=10",
    "cookTime": 20,
    "ingredients": [
      { "name": "pumpkin", "weight": 35 },
      { "name": "egg", "weight": 25 },
      { "name": "minced pork", "weight": 20 },
      { "name": "garlic", "weight": 12 },
      { "name": "soy sauce", "weight": 8 }
    ],
    "instructions": [
      "Peel and cut 200g pumpkin into thin slices (1/4-inch thick).",
      "Heat 1.5 tbsp oil in skillet. Sauté 2 minced garlic cloves and 80g minced pork for 2 minutes.",
      "Add pumpkin slices and 3 tbsp water. Cover pan with lid and steam over medium heat for 4-5 minutes until pumpkin softens.",
      "Push pumpkin to side. Crack 1 egg into space, scramble briefly, then fold into pumpkin.",
      "Season with 1 tbsp soy sauce and 1/2 tsp sugar. Stir-fry gently for 1 minute so pumpkin doesn't mash completely."
    ]
  },
  {
    "title": "Spaghetti Aglio e Olio",
    "description": "Simple pasta with garlic, olive oil, and dried chili.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFwU-KZABhTG3Z-q23rfXfQCwDCT6zlmGM92Q5tkixUg&s=10",
    "cookTime": 15,
    "ingredients": [
      { "name": "spaghetti", "weight": 30 },
      { "name": "olive oil", "weight": 25 },
      { "name": "garlic", "weight": 20 },
      { "name": "bacon", "weight": 15 },
      { "name": "dried chili", "weight": 10 }
    ],
    "instructions": [
      "Boil 100g spaghetti in salted water until al dente; reserve 1/4 cup pasta water.",
      "Heat 3 tbsp extra virgin olive oil in skillet over medium-low heat. Add 4 thinly sliced garlic cloves, diced bacon, and sliced dried red chilies.",
      "Sauté gently for 3-4 minutes until garlic is light golden (do not burn).",
      "Add drained spaghetti directly into skillet with 2 tbsp reserved pasta water.",
      "Toss vigorously over medium heat for 1 minute until oil emulsifies onto pasta. Season with salt and parsley."
    ]
  },
  {
    "title": "Caesar Salad",
    "description": "Crisp romaine with parmesan, croutons, and caesar dressing.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDUlLoLYj8BhpAk4_VFeT5mNZOAaigdcOowSrPIh-QYQ&s=10",
    "cookTime": 10,
    "ingredients": [
      { "name": "romaine lettuce", "weight": 30 },
      { "name": "caesar dressing", "weight": 25 },
      { "name": "parmesan", "weight": 20 },
      { "name": "croutons", "weight": 15 },
      { "name": "bacon", "weight": 10 }
    ],
    "instructions": [
      "Fry 2 strips of bacon in a pan until crispy; chop into small bits.",
      "Wash and thoroughly dry 1 head of romaine lettuce, then chop into bite-sized pieces.",
      "In a large salad bowl, combine lettuce and 3 tbsp Caesar dressing. Toss until leaves are lightly coated.",
      "Add croutons and crisp bacon bits.",
      "Shave fresh Parmesan cheese generously over top before serving."
    ]
  },
  {
    "title": "Crispy Tofu with Sweet Chili Sauce",
    "description": "Golden fried tofu served with sweet chili sauce and peanuts.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJmfJMln-ArcsLtIIqGEWGZs6jFgO4HfJUPXfNKUQHZw&s=10",
    "cookTime": 15,
    "ingredients": [
      { "name": "tofu", "weight": 40 },
      { "name": "sweet chili sauce", "weight": 30 },
      { "name": "oil", "weight": 18 },
      { "name": "crushed peanut", "weight": 12 }
    ],
    "instructions": [
      "Press 1 block firm white tofu with paper towels to remove moisture, then cut into 1-inch cubes.",
      "Heat 1 inch of cooking oil in a skillet over medium-high heat (180°C / 350°F).",
      "Carefully add tofu cubes in a single layer. Deep fry for 6-8 minutes, turning occasionally until all sides are golden and crispy.",
      "Drain fried tofu on paper towels.",
      "Serve warm accompanied by a dipping bowl of sweet chili sauce topped with crushed roasted peanuts and cilantro."
    ]
  },
  {
    "title": "Pan-Seared Salmon",
    "description": "Salmon fillet with crispy skin served with lemon.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnnYRRmuKQ0MCze9QpRwHIv-RGmnljvQVMsYjKu6AvWg&s=10",
    "cookTime": 15,
    "ingredients": [
      { "name": "salmon fillet", "weight": 40 },
      { "name": "lemon", "weight": 20 },
      { "name": "butter", "weight": 20 },
      { "name": "salt", "weight": 10 },
      { "name": "black pepper", "weight": 10 }
    ],
    "instructions": [
      "Pat 1 salmon fillet completely dry with paper towels. Season both sides with salt and black pepper.",
      "Heat 1 tbsp oil in a non-stick skillet over medium-high heat until hot.",
      "Place salmon skin-side down, pressing flat with a spatula for 10 seconds. Cook undisturbed for 4-5 minutes until skin is very crispy.",
      "Flip salmon, add 1 tbsp butter and garlic to pan, baste melted butter over salmon for another 2-3 minutes.",
      "Remove to plate and squeeze fresh lemon juice over fillet before serving."
    ]
  },
  {
    "title": "Mushroom Stir-Fry",
    "description": "Assorted mushrooms stir-fried with garlic and oyster sauce.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY0pgglyq32RhcV5fxnNzZLwrOsMXVxKC1cmUv5pYTAA&s=10",
    "cookTime": 12,
    "ingredients": [
      { "name": "mushroom", "weight": 35 },
      { "name": "oyster sauce", "weight": 25 },
      { "name": "garlic", "weight": 20 },
      { "name": "green onion", "weight": 12 },
      { "name": "soy sauce", "weight": 8 }
    ],
    "instructions": [
      "Clean 200g mixed mushrooms (shiitake, oyster, or button) and slice/tear into bite-sized pieces.",
      "Heat 1.5 tbsp oil in wok over high heat. Add 3 minced garlic cloves and sauté for 20 seconds.",
      "Add mushrooms and stir-fry over high heat for 2-3 minutes until mushrooms soften.",
      "Season with 1.5 tbsp oyster sauce, 1 tsp light soy sauce, and 1/2 tsp sugar.",
      "Toss with chopped green onions for 30 seconds and serve immediately."
    ]
  },
  {
    "title": "Spicy Cucumber Salad",
    "description": "Refreshing smashed cucumber salad with chili and garlic.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5q4BnZ906_AIZsytZ1hUYhXS9gfi0eh-pxl_ww--fow&s=10",
    "cookTime": 10,
    "ingredients": [
      { "name": "cucumber", "weight": 35 },
      { "name": "chili oil", "weight": 25 },
      { "name": "vinegar", "weight": 18 },
      { "name": "garlic", "weight": 12 },
      { "name": "soy sauce", "weight": 10 }
    ],
    "instructions": [
      "Place 2 English cucumbers under a flat side of a knife and smash gently until cracked, then cut into bite-sized pieces.",
      "In a bowl, mix dressing: 1 tbsp soy sauce, 1 tbsp Chinese black vinegar, 1 tbsp chili oil, 1 tsp sugar, and 2 minced garlic cloves.",
      "Add smashed cucumber to bowl.",
      "Toss thoroughly to coat cucumber pieces in dressing.",
      "Chill for 10 minutes in fridge before serving for maximum crispness."
    ]
  },
  {
    "title": "Pork Meatballs",
    "description": "Seasoned fried pork meatballs served as a snack.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuejCGatQkKxS-wP66ZzYdNG81-OztM19PjCmLE3-LdQ&s=10",
    "cookTime": 20,
    "ingredients": [
      { "name": "minced pork", "weight": 35 },
      { "name": "coriander root", "weight": 20 },
      { "name": "garlic", "weight": 20 },
      { "name": "pepper", "weight": 15 },
      { "name": "oil", "weight": 10 }
    ],
    "instructions": [
      "Pound 2 coriander roots, 2 garlic cloves, and 1/2 tsp black peppercorns into a paste.",
      "Mix paste with 250g minced pork, 1 tbsp soy sauce, and 1 tsp cornstarch. Knead well until sticky.",
      "Roll mixture into small 1-inch meatballs.",
      "Heat oil in a skillet over medium heat.",
      "Fry meatballs for 6-8 minutes, rolling them around until golden brown all over and cooked through."
    ]
  },
  {
    "title": "Chicken Curry Noodles (Khao Soi)",
    "description": "Northern Thai coconut curry noodles with chicken.",
    "image": "https://asianinspirations.com.au/recipes/northern-thai-chicken-curry-noodles-khao-soi/",
    "cookTime": 40,
    "ingredients": [
      { "name": "chicken drumstick", "weight": 30 },
      { "name": "khao soi paste", "weight": 25 },
      { "name": "coconut milk", "weight": 20 },
      { "name": "egg noodles", "weight": 15 },
      { "name": "shallot", "weight": 10 }
    ],
    "instructions": [
      "Fry 2 tbsp Khao Soi curry paste in 1/2 cup coconut milk until fragrant oil separates.",
      "Add 2 chicken drumsticks, stir-fry to coat, then pour in 1.5 cups coconut milk and 1 cup chicken broth.",
      "Simmer covered on medium-low for 25-30 minutes until chicken drumsticks are very tender.",
      "Boil egg noodles; deep-fry a small portion of egg noodles until crispy for topping.",
      "Place soft noodles in a bowl, pour over chicken curry broth, top with crispy noodles, and serve with sliced shallots, pickled mustard greens, and lime wedges."
    ]
  },
  {
    "title": "Pork Panang Curry",
    "description": "Thick and creamy Thai red curry with pork and kaffir lime leaves.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJn2Bn6PlYjGYJnLZj51zUhDQEkqrhGv9XsI1lKthJ3JoZJbPVvWSstjsz&s=10",
    "cookTime": 25,
    "ingredients": [
      { "name": "pork", "weight": 35 },
      { "name": "panang curry paste", "weight": 25 },
      { "name": "coconut milk", "weight": 20 },
      { "name": "kaffir lime leaves", "weight": 12 },
      { "name": "fish sauce", "weight": 8 }
    ],
    "instructions": [
      "Heat 1/2 cup coconut cream in a pan over medium heat until oil separates.",
      "Add 2 tbsp Panang curry paste and stir-fry for 2 minutes until aromatic.",
      "Add 250g sliced pork tenderloin and cook until surface changes color.",
      "Pour in 1/2 cup additional coconut milk. Season with 1 tbsp fish sauce and 1 tbsp palm sugar.",
      "Simmer for 5 minutes until sauce thickens, then stir in finely shredded kaffir lime leaves and red chili slices."
    ]
  },
  {
    "title": "Boiled Pork Dumplings",
    "description": "Soft pork filled dumplings served with dipping sauce.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgZZtqpyPQhEuuWk2ePaM3Hsj6d7fzUxdionbJRb-11g&s=10",
    "cookTime": 20,
    "ingredients": [
      { "name": "dumpling wrappers", "weight": 30 },
      { "name": "minced pork", "weight": 30 },
      { "name": "cabbage", "weight": 20 },
      { "name": "soy sauce", "weight": 12 },
      { "name": "sesame oil", "weight": 8 }
    ],
    "instructions": [
      "Mix 150g minced pork, 1/2 cup finely shredded cabbage, 1 tbsp soy sauce, and 1 tsp sesame oil in a bowl until sticky.",
      "Place 1 spoonful of filling in center of dumpling wrapper, wet edges with water, fold in half, and pleat edges to seal.",
      "Bring a large pot of water to a rolling boil.",
      "Drop dumplings in water. Once water boils again, add 1/2 cup cold water (repeat twice). Boil for 5-6 minutes until all dumplings float.",
      "Remove with slotted spoon and serve with soy-vinegar dipping sauce."
    ]
  },
  {
    "title": "Grilled Pork Neck",
    "description": "Marinated tender pork neck grilled and served with spicy sauce.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSenFnhHYKWfsrt6zSlbgc2Pda-tM2KFibFaAHPHqSbog&s=10",
    "cookTime": 30,
    "ingredients": [
      { "name": "pork neck", "weight": 35 },
      { "name": "lime", "weight": 20 },
      { "name": "oyster sauce", "weight": 20 },
      { "name": "chili powder", "weight": 15 },
      { "name": "black pepper", "weight": 10 }
    ],
    "instructions": [
      "Marinate 300g pork neck with 1 tbsp oyster sauce, 1 tsp soy sauce, 1 tsp palm sugar, and 1/2 tsp crushed black pepper for 20 minutes.",
      "Grill pork neck on charcoal grill or grill pan over medium heat for 6-8 minutes per side until cooked through and slightly charred.",
      "Let meat rest for 5 minutes, then slice thinly against the grain.",
      "Mix dipping sauce (Jaew): 2 tbsp fish sauce, 1.5 tbsp lime juice, 1 tsp chili flakes, 1 tsp toasted rice powder, and chopped cilantro.",
      "Serve sliced pork hot with dipping sauce."
    ]
  }
];

module.exports = recipes;