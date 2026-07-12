import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRecipe } from "../shared/api/recipesApi";

export const useCreateRecipe = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createRecipe,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["recipes"] }),
    })
};