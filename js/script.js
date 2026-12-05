// Yettie's Drink Explorer

const apiURL = "https://www.thecocktaildb.com/api/json/v1/1/";

const drinkContainer = document.getElementById("drinkContainer");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const randomButton = document.getElementById("randomButton");
const drinkDetails = document.getElementById("drinkDetails");
const favoritesGrid = document.getElementById("favoritesGrid");

// Yettie's Favorite Drink Recipes
const favoriteRecipes = {
    "Sex on the Beach": {
        strDrink: "Sex on the Beach",
        strCategory: "Cocktail",
        strAlcoholic: "Alcoholic",
        strInstructions: "Fill a glass with ice. Add vodka, peach schnapps, orange juice, and cranberry juice. Stir gently and garnish with an orange slice.",
        strIngredient1: "Vodka",
        strMeasure1: "1 1/2 oz",
        strIngredient2: "Peach Schnapps",
        strMeasure2: "1/2 oz",
        strIngredient3: "Orange Juice",
        strMeasure3: "2 oz",
        strIngredient4: "Cranberry Juice",
        strMeasure4: "2 oz"
    },

    "Strawberry Daiquiri": {
        strDrink: "Strawberry Daiquiri",
        strCategory: "Cocktail",
        strAlcoholic: "Alcoholic",
        strInstructions: "For a daiquiri on the rocks, add white rum, strawberry puree, lime juice, and simple syrup to a shaker with ice. Shake well and strain over fresh ice. Garnish with a strawberry.",
        strIngredient1: "White Rum",
        strMeasure1: "2 oz",
        strIngredient2: "Strawberry Puree",
        strMeasure2: "1 oz",
        strIngredient3: "Fresh Lime Juice",
        strMeasure3: "1 oz",
        strIngredient4: "Simple Syrup",
        strMeasure4: "1/2 oz"
    },

    "Appletini": {
        strDrink: "Appletini",
        strCategory: "Cocktail",
        strAlcoholic: "Alcoholic",
        strInstructions: "Add vodka, sour apple schnapps, and lemon juice to a shaker with ice. Shake well and strain into a chilled cocktail glass. Garnish with an apple slice.",
        strIngredient1: "Vodka",
        strMeasure1: "1 1/2 oz",
        strIngredient2: "Sour Apple Schnapps",
        strMeasure2: "1 oz",
        strIngredient3: "Lemon Juice",
        strMeasure3: "1/2 oz"
    },

    "Kiss on the Lips": {
        strDrink: "Kiss on the Lips",
        strCategory: "Cocktail",
        strAlcoholic: "Alcoholic",
        strInstructions: "Combine mango puree, peach schnapps, and light rum with ice. Shake or blend until combined. Pour into a glass and drizzle grenadine over the top.",
        strIngredient1: "Mango Puree",
        strMeasure1: "2 oz",
        strIngredient2: "Peach Schnapps",
        strMeasure2: "1 oz",
        strIngredient3: "Light Rum",
        strMeasure3: "1 oz",
        strIngredient4: "Grenadine",
        strMeasure4: "1/2 oz"
    },

    "Blue Curaçao": {
        strDrink: "Blue Curaçao",
        strCategory: "Cocktail",
        strAlcoholic: "Alcoholic",
        strInstructions: "Fill a glass with ice. Add vodka and blue curaçao. Top with lemonade and stir gently. Garnish with a lemon slice.",
        strIngredient1: "Vodka",
        strMeasure1: "1 1/2 oz",
        strIngredient2: "Blue Curaçao",
        strMeasure2: "1 oz",
        strIngredient3: "Lemonade",
        strMeasure3: "4 oz"
    },

    "Jack & Coke": {
        strDrink: "Jack & Coke",
        strCategory: "Cocktail",
        strAlcoholic: "Alcoholic",
        strInstructions: "Fill a glass with ice. Add Tennessee whiskey and top with Coca-Cola. Stir gently and garnish with a lime wedge if desired.",
        strIngredient1: "Tennessee Whiskey",
        strMeasure1: "1 1/2 oz",
        strIngredient2: "Coca-Cola",
        strMeasure2: "4 oz"
    }
};

// Show loading message
function showLoading() {
    loading.hidden = false;
    errorMessage.textContent = "";
}

// Hide loading message
function hideLoading() {
    loading.hidden = true;
}

// Fetch drinks from TheCocktailDB API
async function fetchDrinks(url) {
    showLoading();
    drinkContainer.innerHTML = "";
    drinkDetails.hidden = true;
    drinkDetails.innerHTML = "";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to retrieve drink information.");
        }

        const data = await response.json();

        if (!data.drinks) {
            errorMessage.textContent = "No drinks found. Try another search!";
            return;
        }

        displayDrinks(data.drinks);

    } catch (error) {
        errorMessage.textContent = "Something went wrong. Please try again.";
        console.error("API Error:", error);

    } finally {
        hideLoading();
    }
}

// Display drinks from the API
function displayDrinks(drinks) {
    drinkContainer.innerHTML = "";

    drinks.slice(0, 8).forEach(drink => {
        const drinkCard = document.createElement("article");
        drinkCard.classList.add("drink-card");

        const drinkImage = document.createElement("img");
        drinkImage.src = drink.strDrinkThumb;
        drinkImage.alt = drink.strDrink;

        const drinkName = document.createElement("h3");
        drinkName.textContent = drink.strDrink;

        const viewButton = document.createElement("button");
        viewButton.type = "button";
        viewButton.textContent = "View Recipe";

        viewButton.addEventListener("click", function() {
            getDrinkDetails(drink.idDrink);
        });

        drinkCard.appendChild(drinkImage);
        drinkCard.appendChild(drinkName);
        drinkCard.appendChild(viewButton);

        drinkContainer.appendChild(drinkCard);
    });
}

// Get full recipe information from the API
async function getDrinkDetails(drinkId) {
    showLoading();
    drinkDetails.hidden = true;

    try {
        const response = await fetch(
            `${apiURL}lookup.php?i=${encodeURIComponent(drinkId)}`
        );

        if (!response.ok) {
            throw new Error("Unable to retrieve recipe details.");
        }

        const data = await response.json();

        if (!data.drinks) {
            throw new Error("Recipe not found.");
        }

        displayDrinkDetails(data.drinks[0]);

    } catch (error) {
        errorMessage.textContent = "Unable to load this recipe. Please try again.";
        console.error("Recipe Error:", error);

    } finally {
        hideLoading();
    }
}

// Display recipe details
function displayDrinkDetails(drink) {
    drinkDetails.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = `🍹 ${drink.strDrink}`;

    const image = document.createElement("img");
    image.classList.add("recipe-image");
    image.src = drink.strDrinkThumb || "";
    image.alt = drink.strDrink;

    const category = document.createElement("p");
    category.classList.add("recipe-info");
    category.textContent = `Category: ${drink.strCategory || "Not listed"}`;

    const drinkType = document.createElement("p");
    drinkType.classList.add("recipe-info");
    drinkType.textContent = `Type: ${drink.strAlcoholic || "Not listed"}`;

    const ingredientHeading = document.createElement("h3");
    ingredientHeading.textContent = "Ingredients";

    const ingredientList = document.createElement("ul");
    ingredientList.classList.add("ingredients-list");

    for (let i = 1; i <= 15; i++) {
        const ingredient = drink[`strIngredient${i}`];
        const measure = drink[`strMeasure${i}`];

        if (ingredient && ingredient.trim() !== "") {
            const listItem = document.createElement("li");
            listItem.textContent = measure
                ? `${measure.trim()} ${ingredient.trim()}`
                : ingredient.trim();

            ingredientList.appendChild(listItem);
        }
    }

    const instructionsHeading = document.createElement("h3");
    instructionsHeading.textContent = "Instructions";

    const instructions = document.createElement("p");
    instructions.textContent = drink.strInstructions || "Instructions are not available.";

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.classList.add("close-recipe");
    closeButton.textContent = "Close Recipe";

    closeButton.addEventListener("click", function() {
        drinkDetails.hidden = true;
        drinkDetails.innerHTML = "";
    });

    drinkDetails.appendChild(heading);

    if (drink.strDrinkThumb) {
        drinkDetails.appendChild(image);
    }

    drinkDetails.appendChild(category);
    drinkDetails.appendChild(drinkType);
    drinkDetails.appendChild(ingredientHeading);
    drinkDetails.appendChild(ingredientList);
    drinkDetails.appendChild(instructionsHeading);
    drinkDetails.appendChild(instructions);
    drinkDetails.appendChild(closeButton);

    drinkDetails.hidden = false;
    drinkDetails.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Open one of Yettie's favorite recipes
function openFavoriteRecipe(card) {
    const drinkName = card.querySelector("h3").textContent.trim();
    const recipe = favoriteRecipes[drinkName];

    if (!recipe) {
        errorMessage.textContent = "This favorite recipe could not be found.";
        return;
    }

    const favoriteImage = card.querySelector("img");

    const selectedRecipe = {
        ...recipe,
        strDrinkThumb: favoriteImage.getAttribute("src")
    };

    errorMessage.textContent = "";
    displayDrinkDetails(selectedRecipe);
}

// Make favorite cards clickable
favoritesGrid.addEventListener("click", function(event) {
    const card = event.target.closest(".favorite-card");

    if (card) {
        openFavoriteRecipe(card);
    }
});

// Allow favorite cards to work with the keyboard
favoritesGrid.addEventListener("keydown", function(event) {
    const card = event.target.closest(".favorite-card");

    if (card && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        openFavoriteRecipe(card);
    }
});

// Search for a drink
function searchDrinks() {
    const searchTerm = searchInput.value.trim();

    if (searchTerm === "") {
        errorMessage.textContent = "Please enter a drink name.";
        return;
    }

    const searchURL =
        `${apiURL}search.php?s=${encodeURIComponent(searchTerm)}`;

    fetchDrinks(searchURL);
}

// Get a random drink
async function getRandomDrink() {
    showLoading();
    drinkContainer.innerHTML = "";
    drinkDetails.hidden = true;

    try {
        const response = await fetch(`${apiURL}random.php`);

        if (!response.ok) {
            throw new Error("Unable to retrieve a random drink.");
        }

        const data = await response.json();

        if (!data.drinks) {
            throw new Error("No random drink was found.");
        }

        displayDrinkDetails(data.drinks[0]);

    } catch (error) {
        errorMessage.textContent = "Unable to find a random drink. Please try again.";
        console.error("Random Drink Error:", error);

    } finally {
        hideLoading();
    }
}

// Button events
searchButton.addEventListener("click", searchDrinks);
randomButton.addEventListener("click", getRandomDrink);

// Search when the Enter key is pressed
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchDrinks();
    }
});

// Load drinks when the page opens
fetchDrinks(`${apiURL}filter.php?c=Cocktail`);