import { useQuery } from "@tanstack/react-query";
import { getRecipes } from "../shared/api/recipesApi";

export const useRecipes = () => {
    const queryRecipes = useQuery({
        queryKey: ["recipes"],
        queryFn: () => getRecipes(),
    });

    return queryRecipes;
}