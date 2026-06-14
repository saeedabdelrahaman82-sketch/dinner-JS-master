var recipes = [
    {
        name: "Beef Tacos",
        desc: "Crispy Mexican-style tacos filled with seasoned beef",
        image: "images/1.jpeg",
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "3 people",
        review: "4.6 (190 reviews)",
        categories: ["Mexican", "Easy"],
        ingrediants: [
            "300g ground beef",
            "Taco shells",
            "1 onion, diced",
            "Lettuce, shredded",
            "Cheddar cheese",
            "Taco seasoning",
            "Salsa"
        ],
        instructions: [
            "Cook beef with taco seasoning.",
            "Warm taco shells.",
            "Fill shells with beef, lettuce, onion, and cheese.",
            "Top with salsa."
        ],
        tips: [
            "Warm taco shells before filling.",
            "Add lime juice for freshness.",
            "Use fresh lettuce for crunch.",
            "Serve immediately for best texture."
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "32g",
            carbohydrates: "48g",
            fat: "22g",
            fiber: "4g",
            sodium: "780mg"
        }
    },

    {
        name: "Garlic Butter Shrimp",
        desc: "Juicy shrimp cooked in garlic butter sauce",
        image: "images/2.jpeg",
        prepTime: "5 min",
        cookTime: "10 min",
        servings: "2 people",
        review: "4.8 (410 reviews)",
        categories: ["Seafood", "Easy"],
        ingrediants: [
            "300g shrimp",
            "3 tablespoons butter",
            "4 garlic cloves, minced",
            "Lemon juice",
            "Parsley"
        ],
        instructions: [
            "Melt butter and cook garlic for 1 minute.",
            "Add shrimp and cook until pink.",
            "Squeeze lemon and garnish with parsley.",
            "3 tablespoons butter"
        ],
        tips: [
            "Do not overcook shrimp.",
            "Use fresh garlic, not powder.",
            "Add chili flakes for spice.",
            "Serve with crusty bread."
        ],
        nutrition: {
            calories: "380 kcal",
            protein: "34g",
            carbohydrates: "4g",
            fat: "24g",
            fiber: "0g",
            sodium: "650mg"
        }
    },

    {
        name: "Chicken Caesar Salad",
        desc: "Fresh romaine lettuce with grilled chicken and Caesar dressing",
        image: "images/3.jpg",
        prepTime: "12 min",
        cookTime: "8 min",
        servings: "2 people",
        review: "4.5 (260 reviews)",
        categories: ["Salad", "Healthy"],
        ingrediants: [
            "Romaine lettuce",
            "Grilled chicken breast",
            "Croutons",
            "Parmesan",
            "Caesar dressing"
        ],
        instructions: [
            "Chop lettuce.",
            "Slice chicken.",
            "Mix with croutons and dressing.",
            "Top with parmesan."
        ],
        tips: [
            "Grill chicken fresh.",
            "Add dressing gradually.",
            "Use cold lettuce.",
            "Serve immediately."
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "36g",
            carbohydrates: "20g",
            fat: "28g",
            fiber: "3g",
            sodium: "700mg"
        }
    },

    {
        name: "Penne Arrabiata",
        desc: "Spicy Italian pasta with chili and tomato sauce",
        image: "images/4.jpeg",
        prepTime: "8 min",
        cookTime: "15 min",
        servings: "2 people",
        review: "4.3 (180 reviews)",
        categories: ["Italian","Easy"],
        ingrediants: [
            "200g penne pasta",
            "Tomato sauce",
            "Garlic",
            "Chili flakes",
            "Olive oil",
            "Parsley"
        ],
        instructions: [
            "Cook pasta.",
            "Sauté garlic and chili.",
            "Add tomato sauce.",
            "Mix pasta and serve."
        ],
        tips: [
            "Salt pasta water well.",
            "Use good olive oil.",
            "Adjust chili to taste.",
            "Finish with fresh parsley."
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "14g",
            carbohydrates: "82g",
            fat: "12g",
            fiber: "6g",
            sodium: "520mg"
        }
    },

    {
        name: "BBQ Chicken Wings",
        desc: "Sweet and smoky wings baked until crispy",
        image: "images/5.webp",
        prepTime: "10 min",
        cookTime: "35 min",
        alert:45,
        servings: "3 people",
        review: "4.7 (500 reviews)",
        categories: ["American", "Snack"],
        ingrediants: [
            "12 chicken wings",
            "BBQ sauce",
            "Garlic powder",
            "Salt & pepper"
        ],
        instructions: [
            "Melt butter and cook garlic for 1 minute.",
            "Season wings.",
            "Bake until crispy.",
            "Brush with BBQ sauce."
        ],
        tips: [
            "Dry wings before baking.",
            "Flip halfway through cooking.",
            "Use parchment paper.",
            "Broil at the end."
        ],
        nutrition: {
            calories: "600 kcal",
            protein: "42g",
            carbohydrates: "30g",
            fat: "34g",
            fiber: "0g",
            sodium: "980mg"
        }
    },

    {
        name: "Vegetable Stir Fry",
        desc: "Colorful veggies cooked with soy and ginger",
        image: "images/6.jpeg",
        prepTime: "7 min",
        cookTime: "10 min",
        servings: "2 people",
        review: "4.4 (150 reviews)",
        categories: ["Asian", "Healthy"],
        ingrediants: [
            "Broccoli",
            "Carrots",
            "Bell peppers",
            "Soy sauce",
            "Ginger",
            "Garlic"
        ],
        instructions: [
            "Heat oil.",
            "Add vegetables.",
            "Add soy sauce and ginger.",
            "Serve hot."
        ],
        tips: [
            "Cook on high heat.",
            "Prep veggies before cooking.",
            "Don’t overcook vegetables.",
            "Add sesame oil at the end."
        ],
        nutrition: {
            calories: "220 kcal",
            protein: "6g",
            carbohydrates: "32g",
            fat: "8g",
            fiber: "5g",
            sodium: "560mg"
        }
    },

    {
        name: "Butter Chicken",
        desc: "Creamy Indian chicken curry in tomato butter sauce",
        image: "images/7.jpeg",
        prepTime: "20 min",
        cookTime: "25 min",
        alert:45,
        servings: "3 people",
        review: "4.9 (890 reviews)",
        categories: ["Indian","Intermediate"],
        ingrediants: [
            "Chicken breast",
            "Butter",
            "Tomato puree",
            "Cream",
            "Garam masala",
            "Garlic & ginger"
        ],
        instructions: [
            "Cook chicken.",
            "Add tomato puree.",
            "Mix butter & cream.",
            "Simmer 10 minutes."
        ],
        tips: [
            "Marinate chicken first.",
            "Use low heat for sauce.",
            "Add cream gradually.",
            "Serve with naan."
        ],
        nutrition: {
            calories: "720 kcal",
            protein: "40g",
            carbohydrates: "24g",
            fat: "48g",
            fiber: "4g",
            sodium: "830mg"
        }
    },

    {
        name: "French Toast",
        desc: "Soft bread dipped in egg mixture and pan-fried",
        image: "images/8.jpeg",
        prepTime: "5 min",
        cookTime: "8 min",
        servings: "2 people",
        review: "4.5 (230 reviews)",
        categories: ["Breakfast","Easy"],
        ingrediants: [
            "4 bread slices",
            "2 eggs",
            "Milk",
            "Butter",
            "Cinnamon",
            "Maple syrup"
        ],
        instructions: [
            "Mix eggs, milk, cinnamon.",
            "Dip bread.",
            "Cook with butter.",
            "Serve with syrup."
        ],
        tips: [
            "Use thick bread.",
            "Don’t soak too long.",
            "Cook on medium heat.",
            "Serve hot."
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "14g",
            carbohydrates: "58g",
            fat: "18g",
            fiber: "2g",
            sodium: "420mg"
        }
    },

    {
        name: "Sushi Bowl",
        desc: "Deconstructed sushi with rice, salmon, and veggies",
        image: "images/9.jpeg",
        prepTime: "12 min",
        cookTime: "2 min",
        servings: "2 people",
        review: "4.8 (330 reviews)",
        categories: ["Asian","Easy"],
        ingrediants: [
            "Cooked sushi rice",
            "Raw salmon cubes",
            "Avocado",
            "Cucumber",
            "Soy sauce",
            "Sesame seeds"
        ],
        instructions: [
            "Assemble rice.",
            "Add toppings.",
            "Drizzle soy sauce.",
            "Garnish with sesame."
        ],
        tips: [
            "Use sushi-grade fish.",
            "Season rice well.",
            "Slice ingredients evenly.",
            "Serve fresh."
        ],
        nutrition: {
            calories: "540 kcal",
            protein: "34g",
            carbohydrates: "62g",
            fat: "16g",
            fiber: "5g",
            sodium: "720mg"
        }
    },

    {
        name: "Margherita Pizza",
        desc: "Classic Italian pizza with fresh mozzarella and basil",
        image: "images/10.jpeg",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "2 people",
        review: "4.7 (510 reviews)",
        categories: ["Italian","Intermediate"],
        ingrediants: [
            "Pizza dough",
            "Tomato sauce",
            "Fresh mozzarella",
            "Basil leaves",
            "Olive oil"
        ],
        instructions: [
            "Spread sauce.",
            "Add mozzarella.",
            "Bake.",
            "Top with basil."
        ],
        tips: [
            "Preheat oven well.",
            "Use fresh mozzarella.",
            "Don’t overload toppings.",
            "Finish with olive oil."
        ],
        nutrition: {
            calories: "680 kcal",
            protein: "28g",
            carbohydrates: "86g",
            fat: "24g",
            fiber: "4g",
            sodium: "920mg"
        }
    },

    {
        name: "Lemon Pepper Salmon",
        desc: "Oven-baked salmon with fresh lemon and cracked pepper",
        image: "images/11.jpeg",
        prepTime: "5 min",
        cookTime: "12 min",
        servings: "2 people",
        review: "4.6 (270 reviews)",
        categories: ["Seafood", "Intermediate"],
        ingrediants: [
            "2 salmon fillets",
            "Lemon juice",
            "Black pepper",
            "Olive oil",
            "Salt"
        ],
        instructions: [
            "Season salmon.",
            "Bake for 12 minutes.",
            "Squeeze lemon on top.",
            "Olive oil"
        ],
        tips: [
            "Do not overcook.",
            "Use fresh lemon.",
            "Bake skin-side down.",
            "Rest before serving."
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "38g",
            carbohydrates: "2g",
            fat: "34g",
            fiber: "0g",
            sodium: "410mg"
        }
    },

    {
        name: "Chocolate Lava Cake",
        desc: "Warm chocolate cake with molten gooey center",
        image: "images/12.jpeg",
        prepTime: "10 min",
        cookTime: "12 min",
        servings: "2 people",
        review: "4.9 (720 reviews)",
        categories: ["Dessert","Easy"],
        ingrediants: [
            "100g chocolate",
            "2 eggs",
            "Butter",
            "Sugar",
            "Flour"
        ],
        instructions: [
            "Mix melted chocolate and butter.",
            "Add eggs and sugar.",
            "Add flour.",
            "Bake until edges set."
        ],
        tips: [
            "Do not overbake.",
            "Grease ramekins well.",
            "Serve immediately.",
            "Add ice cream."
        ],
        nutrition: {
            calories: "540 kcal",
            protein: "8g",
            carbohydrates: "62g",
            fat: "30g",
            fiber: "4g",
            sodium: "180mg"
        }
    }
];

function tryAnother() {

    var number = Math.floor(Math.random() * recipes.length)
    var currentRecipe = recipes[number];
   
    document.getElementById("review-sec").innerHTML = recipes[number].review
    document.getElementById("recipe-img").src = recipes[number].image
    document.getElementById("recipe-pr").innerHTML = recipes[number].prepTime
    document.getElementById("recipe-time").innerHTML = recipes[number].cookTime
    document.getElementById("recipe-serv").innerHTML = recipes[number].servings
    document.getElementById("recipe-cat-2").innerHTML = recipes[number].categories[0]
    document.getElementById("recipe-cat-1").innerHTML = recipes[number].categories[1]
    document.getElementById("recipe-name").innerHTML = recipes[number].name
    document.getElementById("recipe-desc").innerHTML = recipes[number].desc

    document.getElementById(id = "nutrition-1").innerHTML = recipes[number].nutrition.calories
    document.getElementById(id = "nutrition-2").innerHTML = recipes[number].nutrition.protein
    document.getElementById(id = "nutrition-3").innerHTML = recipes[number].nutrition.carbohydrates
    document.getElementById(id = "nutrition-6").innerHTML = recipes[number].nutrition.fat
    document.getElementById(id = "nutrition-5").innerHTML = recipes[number].nutrition.fiber
    document.getElementById(id = "nutrition-4").innerHTML = recipes[number].nutrition.sodium

    var ingredientHTML = "";
    for (var i = 0; i < recipes[number].ingrediants.length; i++)
        ingredientHTML +=
            ` <li id="recipe-ing" class="list-group-item d-flex align-items-center">
                                                <span  class="badge rounded-circle bg-orange me-3 number-badge">${i + 1}</span>
                                                ${recipes[number].ingrediants[i]}
                                            </li>`


    document.getElementById("ingredients-list").innerHTML = ingredientHTML
    number++
    if (number > recipes.length - 1) {
        number = 0
    };
    var instructionsHTML = "";
    for (var i = 0; i < recipes[number].instructions.length; i++)
        instructionsHTML +=
            `  <li class="instruction-item d-flex align-items-start">
                                                <span class="step-number">${i + 1}</span>
                                                <p class="mb-0">${recipes[number].instructions[i]}</p>
                                            </li>`


    document.getElementById("instructions-list").innerHTML = instructionsHTML
    number++
    if (number > recipes.length - 1) {
        number = 0
    }
    
    var chefnotesHTML = "";
    for (var i = 0; i < recipes[number].tips.length; i++)
        chefnotesHTML +=
            `   <li class="chef-tip-item d-flex align-items-start">
                                                <span class="chef-tip-icon">
                                                    <i class="fa-solid fa-check"></i>
                                                </span>
                                                ${recipes[number].tips[i]}
                                            </li>`


    document.getElementById("chefnotes-list").innerHTML = chefnotesHTML
    number++
    if (number > recipes.length - 1) {
        number = 0
    }


var warningBox = document.getElementById("Warring");
warningBox.innerHTML = "";

if (currentRecipe.alert >= 45) {
    warningBox.innerHTML = `
        <div class="Warring-tip-item d-flex align-items-center gap-3">
            <i class="fa-solid fa-triangle-exclamation"
               style="color:#ff004c; font-size:xx-large;"></i>

            <div>
                <h4 class="text-danger mb-1">Extended Preparation Time</h4>
                <p class="text-danger mb-0">
                    This recipe requires more than 45 minutes to prepare.
                    Plan accordingly!
                </p>
            </div>
        </div>
    `;
}
    
}
