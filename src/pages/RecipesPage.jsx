import { useRecipes } from "../hooks/useRecipes";
import Loader from "../shared/components/Loader";
import ErrorMessage from "../shared/components/ErrorMessage";
import RecipeCard from "../shared/components/RecipeCard";
import { useCreateRecipe } from "../hooks/useCreateRecipe";
import { toast } from "react-toastify";
import { Select } from "antd";
import { useState } from "react";
import { useRecipesByTag } from "../hooks/useRecipesByTag";
import { useTags } from "../hooks/useTags";
import RecipeForm from "../shared/components/RecipeForm";

const RecipesPage = () => {
    const { mutate } = useCreateRecipe();
    const [selectedTag, setSelectedTag] = useState("");
    const { data: tags = [] } = useTags();
    const { data: recipesByTag = [] } = useRecipesByTag(selectedTag);
    const { data: recipes = [], isLoading, isError, error } = useRecipes();
    const recipesList = selectedTag ? recipesByTag : recipes;

    if (isLoading) {
      return <Loader />
    }

    if (isError) {
      return <ErrorMessage message={error.message} />
    }

    const handleCreate = (values) => {
      mutate(values, {
        onSuccess: () => {
          toast.success("Recipe created successfully");
        },
        onError: (error) => {
          toast.error(error.message);
        },
      });
    };

  return (
    <div>
        <h1 className="text-4xl font-bold text-center mb-8">
          Recipes
        </h1>
        <Select
          placeholder="Select a tag"
          value={selectedTag}
          onChange={(value) => setSelectedTag(value)}
          className="mb-6"
          allowClear
        >
          {tags?.map((tag) => (
            <Select.Option key={tag} value={tag}>
              {tag}
            </Select.Option>
          ))}
        </Select>
        <RecipeForm onFinish={handleCreate} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipesList?.map((recipe) => (
                <RecipeCard 
                  key={recipe.id} 
                  recipe={recipe} 
                />
            ))}
        </div>
    </div>
  );
}

export default RecipesPage;