
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  // When user clicks the home again and again, page refreshment should happen
  const handleRefresh = (event, path) => {
    if (location.pathname === path) {
      event.preventDefault();
      window.location.reload();
    }
  };

  // Fetch recipes whenever the search text changes
  useEffect(() => {
    if (!search.trim()) {
      setRecipes([]);
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(search.trim())}`
        );

        const data = await response.json();
        setRecipes(data.meals || []);

      } catch (error) {
        console.error('Recipe search failed:', error);
        setRecipes([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);

  }, [search]);

  const handleRecipeClick = (recipe) => {
    navigate(`/recipes/${recipe.strCategory}/${recipe.idMeal}`, {
      state: {
        fromSearch: true,
        searchQuery: search
      }
    });

    setSearch('');
    setRecipes([]);
    setShowSearch(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-stone-950/90 backdrop-blur-md shadow-md px-3 sm:px-6 py-4">

      <div className="w-full flex items-center justify-between gap-2">

        {/* Logo */}
        <Link
          to="/"
          onClick={(event) => handleRefresh(event, '/')}
          className="text-xl sm:text-2xl font-bold text-orange-500 whitespace-nowrap"
        >
          Recipe Finder
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-3 sm:gap-8">

          <Link
            to="/"
            onClick={(event) => handleRefresh(event, '/')}
            className="text-white text-sm sm:text-base font-medium hover:text-orange-400"
          >
            Home
          </Link>

          <Link
            to="/recipes"
            onClick={(event) => handleRefresh(event, '/recipes')}
            className="text-white text-sm sm:text-base font-medium hover:text-orange-400"
          >
            Categories
          </Link>

          {/* Search */}
          <button
            onClick={() => {
              setShowSearch(!showSearch);
              setSearch('');
              setRecipes([]);
            }}
            className="bg-black text-white p-2 sm:p-3 rounded-full shadow-lg hover:bg-orange-600 transition-all"
          >
            {showSearch ? <X size={22} /> : <Search size={22} />}
          </button>

        </div>
      </div>

      {/* Search Input and Results */}
      {showSearch && (
        <div className="relative w-full max-w-xl mx-auto mt-4">

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search recipes..."
            autoFocus
            className="w-full px-4 py-3 rounded-lg bg-white text-black border border-gray-300 outline-none focus:ring-2 focus:ring-orange-500"
          />

          {search.trim() && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-lg shadow-xl max-h-96 overflow-y-auto z-50">

              {loading && (
                <p className="p-4 text-center text-gray-500">
                  Searching recipes...
                </p>
              )}

              {!loading && recipes.length === 0 && (
                <p className="p-4 text-center text-gray-500">
                  No recipes found!
                </p>
              )}

              {!loading && recipes.map((recipe) => (
                <div
                  key={recipe.idMeal}
                  onClick={() => handleRecipeClick(recipe)}
                  className="flex items-center gap-3 p-3 cursor-pointer hover:bg-orange-50 transition"
                >
                  <img
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                    className="w-14 h-14 rounded-lg object-cover"
                  />

                  <p className="text-gray-800 font-medium">
                    {recipe.strMeal}
                  </p>
                </div>
              ))}

            </div>
          )}

        </div>
      )}

    </nav>
  );
}

export default Navbar;
