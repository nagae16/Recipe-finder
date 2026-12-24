
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/NavBar';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Recipes from './pages/Recipes';
import RecipeCard from './pages/RecipeCard';

function App() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{
          backgroundImage: "url('/Recipe-finder/background-image.png')"
      }}
    >
      <Navbar />
    
    <main className="w-full">
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/recipes" element={<Categories />} />

        <Route path="/recipes/:category" element={<Recipes />} />

        <Route
          path="/recipes/:category/:id"
          element={<RecipeCard />}
        />
      </Routes>
    </main>

    </div>
  );
}

export default App;
