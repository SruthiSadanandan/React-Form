import { useState } from "react";

function RecipeBook() {

  // State for recipes
  const [recipes, setRecipes] = useState([]);

  // State for form inputs
  const [recipeName, setRecipeName] = useState("");
  const [ingredients, setIngredients] = useState("");

  // Add Recipe
  const addRecipe = (e) => {

    e.preventDefault();

    // Validation
    if (!recipeName || !ingredients) {
      alert("Please fill all fields");
      return;
    }

    // New Recipe Object
    const newRecipe = {
      id: Date.now(),
      name: recipeName,
      ingredients: ingredients,
    };

    // Update Recipes List
    setRecipes([...recipes, newRecipe]);

    // Clear Inputs
    setRecipeName("");
    setIngredients("");
  };

  // Delete Recipe
  const deleteRecipe = (id) => {

    const updatedRecipes = recipes.filter(
      (recipe) => recipe.id !== id
    );

    setRecipes(updatedRecipes);
  };

  return (
    <div style={styles.container}>

      <h1>Recipe Book Application</h1>

      {/* Recipe Form */}

      <form onSubmit={addRecipe} style={styles.form}>

        <input
          type="text"
          placeholder="Recipe Name"
          value={recipeName}
          onChange={(e) =>
            setRecipeName(e.target.value)
          }
          style={styles.input}
        />

        <textarea
          placeholder="Ingredients"
          value={ingredients}
          onChange={(e) =>
            setIngredients(e.target.value)
          }
          style={styles.textarea}
        />

        <button type="submit" style={styles.addBtn}>
          Add Recipe
        </button>

      </form>

      {/* View Recipes */}

      <div style={styles.recipeContainer}>

        {
          recipes.length === 0 ? (
            <p>No Recipes Added</p>
          ) : (
            recipes.map((recipe) => (

              <div key={recipe.id} style={styles.card}>

                <h3>{recipe.name}</h3>

                <p>
                  <strong>Ingredients:</strong>
                </p>

                <p>{recipe.ingredients}</p>

                <button
                  onClick={() =>
                    deleteRecipe(recipe.id)
                  }
                  style={styles.deleteBtn}
                >
                  Delete
                </button>

              </div>
            ))
          )
        }

      </div>

    </div>
  );
}

const styles = {
  container: {
    width: "80%",
    margin: "30px auto",
    textAlign: "center",
    fontFamily: "Arial",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "400px",
    margin: "20px auto",
  },

  input: {
    padding: "10px",
    fontSize: "16px",
  },

  textarea: {
    padding: "10px",
    fontSize: "16px",
    height: "100px",
  },

  addBtn: {
    padding: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },

  recipeContainer: {
    marginTop: "30px",
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },

  card: {
    border: "1px solid #ccc",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 5px gray",
  },

  deleteBtn: {
    marginTop: "10px",
    padding: "8px 15px",
    cursor: "pointer",
  },
};

export default RecipeBook;