import { Card } from "antd";

const RecipeCard = ({ recipe }) => {
  return (
    <div>
        <Card className="h-full">
            <img 
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-60 object-cover rounded"
            />

            <div className="mt-4">
                <h2 className="text-xl font-bold">
                    {recipe.name}
                </h2>
                <p className="text-gray-600 font-bold">
                   Cuisine: {recipe.cuisine}
                </p>
                <p className="text-gray-600 font-bold">
                    Difficulty: {recipe.difficulty}
                </p>
                <p className="text-yellow-500 font-semibold">
                  ⭐ {recipe.rating}
                </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
                {recipe?.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="bg-blue-100 px-2 py-1 rounded"
                    >
                     # {tag}
                    </span>
                ))}
            </div>
        </Card>
    </div>
  );
}

export default RecipeCard;
