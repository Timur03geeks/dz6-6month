import { useQuery } from "@tanstack/react-query";
import { getRecipesByTag } from "../shared/api/recipesApi";

export const useRecipesByTag = (tag) => {
    return useQuery({
        queryKey: ["recipes", tag],
        queryFn: () => getRecipesByTag(tag),
        enabled: !!tag,
    });
}