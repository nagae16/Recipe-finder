
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useLocation, useNavigate } from 'react-router-dom';

function RecipeCard() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (location.state?.fromSearch) {
      navigate(`/recipes?search=${encodeURIComponent(location.state.searchQuery)}`);
    } else {
      navigate(-1);
    }
  };
 

  useEffect(() => {
    const fetchRecipeCard = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch recipe details');
        }

        const data = await response.json();

        if (!data.meals) {
          throw new Error('Recipe not found');
        }

        setRecipe(data.meals[0]);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipeCard();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100">
        <h2 className="text-xl font-semibold text-orange-600">
          Loading recipe details...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100">
        <h2 className="text-xl font-semibold text-red-600">
          {error}
        </h2>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">
          Recipe not found
        </h2>
      </div>
    );
  }

  // Collect ingredients and measurements
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];

    if (ingredient && ingredient.trim()) {
      ingredients.push({
        ingredient,
        measure
      });
    }
  }

  return (
    <div
      className="relative isolate min-h-screen bg-cover bg-center bg-fixed mb-0"
      style={{
        backgroundImage: `
          linear-gradient(rgba(25, 12, 8, 0.72), rgba(25, 12, 8, 0.82)),
          url('/food-background.png')
        `
      }}
    >

       <div className="sticky top-15 z-40 w-full backdrop-blur-md py-3 mb-4">
      <button
        onClick={() => window.history.back()}
        className="inline-flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full font-semibold shadow-lg
          hover:bg-orange-600 hover:border-orange-500 hover:shadow-orange-500/30
          hover:-translate-x-1 transition-all duration-300 cursor-pointer"
      >
        <span className="text-xl transition-transform duration-300">
          ←
        </span>
        <span>Back</span>
    </button>
    </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Recipe Heading and Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center mb-10">

          {/* Recipe Information */}
          <div className="text-white">

            {recipe.strCategory && (
              <span className="inline-block bg-white text-orange-600 text-lg font-bold px-5 py-2 rounded-full mb-5 shadow-md">
                CATEGORY: {recipe.strCategory}
              </span>
            )}

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
              {recipe.strMeal}
            </h1>

            {recipe.strArea && (
              <p className="text-lg sm:text-xl text-orange-100 mb-6">
                A delicious {recipe.strArea} recipe
              </p>
            )}

            <p className="text-stone-200 leading-7 max-w-lg">
              Discover the ingredients and cooking instructions
              needed to prepare this delicious recipe.
            </p>

          </div>

          {/* Recipe Image */}
          <div>
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-64 sm:h-80 lg:h-[400px] object-cover rounded-2xl border-4 border-white/80 shadow-2xl"
            />
          </div>

        </div>

        {/* Ingredients and Cooking Instructions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Ingredients Card */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-xl">

            <h2 className="text-2xl font-bold text-stone-900 mb-6 flex items-center gap-3">
              <span className="text-orange-600">🍲</span>
              Ingredients
            </h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">

              {ingredients.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 border-b border-stone-200 pb-3 text-stone-700"
                >
                  <span className="text-orange-600 font-bold">
                    ›
                  </span>

                  <span className="text-sm sm:text-base">
                    <span className="font-semibold text-stone-900">
                      {item.measure}
                    </span>{' '}
                    {item.ingredient}
                  </span>

                </li>
              ))}

            </ul>

          </div>

          {/* Cooking Instructions Card */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-xl">

            <h2 className="text-2xl font-bold text-stone-900 mb-6 flex items-center gap-3">
              <span className="text-orange-600">👨‍🍳</span>
              Cooking Instructions
            </h2>

            <p className="text-stone-700 leading-8 whitespace-pre-line text-sm sm:text-base">
              {recipe.strInstructions}
            </p>

            {/* YouTube Tutorial Button */}
            {recipe.strYoutube && (
              <a
                href={recipe.strYoutube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-7 bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-700 hover:shadow-lg transition duration-300"
              >
                <span>▶</span>
                Watch Recipe on YouTube
              </a>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}

export default RecipeCard;
