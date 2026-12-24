import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex items-center px-6 sm:px-12 lg:px-20">

      <div className="w-full max-w-2xl text-white">

        <p className="text-orange-600 text-2xl sm:text-4xl font-bold mb-4">
          WELCOME TO RECIPE FINDER
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          Discover Delicious Recipes
        </h1>

        <p className="text-lg text-black leading-8 pb-12">
          Explore a variety of delicious recipes from around the world.
          Find your favourite meals, discover new flavours and enjoy cooking!
        </p>

        <button
          onClick={() => navigate('/recipes')}
          className="bg-orange-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-orange-700 hover:scale-105 transition duration-300 shadow-lg"
        >
          Explore Recipes →
        </button>

      </div>
    </div>
  );
}

export default Home;
