

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';


function Recipes() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch recipes');
        }

        const data = await response.json();
        setRecipes(data.meals || []);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [category]);

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.strMeal.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <h2 className="text-center py-10">Loading recipes...</h2>;
  }

  if (error) {
    return <h2 className="text-center py-10">{error}</h2>;
  }

  return (
    <div className="w-full min-h-screen">

      {/* Sticky Back Button */}
      <div className="sticky top-[72px] z-40 w-full bg-orange-50/95 backdrop-blur-md px-6 py-3">

        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-orange-600 transition-all duration-300 cursor-pointer"
        >
          <span className="text-xl">←</span>
          <span>Back</span>
        </button>

      </div>

      {/* Heading */}
      <h1 className="text-3xl font-bold text-orange-600 text-center my-8">
        {category} Recipes
      </h1>

      {/* Search */}
      <div className="flex justify-center mb-8 px-6">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-3 border border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
        />
      </div>

      {/* Recipe Grid */}
      {filteredRecipes.length === 0 ? (

        <p className="text-center text-gray-500 text-lg">
          No recipes found!
        </p>

      ) : (

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6 pb-8">

          {filteredRecipes.map((recipe) => (

            <div
              className="rounded-lg overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition duration-300"
              key={recipe.idMeal}
              onClick={() =>
                navigate(`/recipes/${category}/${recipe.idMeal}`)
              }
            >

              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-48 object-cover"
              />

              <div className="p-4 bg-white">

                <h3 className="text-lg font-semibold text-gray-800 text-center">
                  {recipe.strMeal}
                </h3>

                <p className="text-sm text-gray-500 text-center mt-2 hover:underline hover:decoration-orange-500 underline-offset-4 hover:text-orange-600 transition duration-300">
                  Click to view recipe
                </p>

              </div>
            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default Recipes;
