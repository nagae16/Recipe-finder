import {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';

function Categories(){
    const [categories, setCategories] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCategories = async () => {
            try{
                const response = await fetch(
                'https://www.themealdb.com/api/json/v1/1/categories.php'
                
                );

                if(!response.ok){
                    throw new Error('Failed to fetch categories');
                }

                const data = await response.json();
                setCategories(data.categories || []);
            } catch(err){
                setError(err.message);
            }finally{
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    if(loading) return <h2>Loading Categories...</h2>;
    if(error) return <h2>{error}</h2>;


    return(
        <div>
            
            <h1 className="text-3xl font-bold text-orange-600 text-center my-8 pt-15">
                Explore Recipe Categories
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6">
                {categories.map((category)=> (
                    <div 
                     key={category.idCategory}
                    // onClick={() => navigate('/recipes/${category.strCategory}')}>
                        onClick={() => navigate(`/recipes/${category.strCategory}`)}
                        className ="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-2 transition duration-300">
                        <img src={category.strCategoryThumb}
                        alt = {category.strCategory}
                        className="w-full h-48 object-cover"/>

                        <h3 className="text-xl font-semibold text-center py-4 text-gray-800">{category.strCategory}</h3>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Categories;