import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createRecipe,
  deleteRecipe,
  findMatchingRecipe,
  generateRecipe,
  getAllRecipes,
  getRecipeById,
  matchRecipe,
  updateRecipe,
} from "../../api/recipes";

// Query keys: invalidating ["recipes"] refreshes every recipe query below.
export const recipeKeys = {
  all: ["recipes"],
  list: () => [...recipeKeys.all, "list"],
  detail: (id) => [...recipeKeys.all, "detail", id],
  match: (id, ingredients) => [...recipeKeys.all, "match", id, ingredients],
};

// ---------- Reads ----------

export function useRecipes() {
  return useQuery({
    queryKey: recipeKeys.list(),
    queryFn: getAllRecipes,
  });
}

export function useRecipe(id) {
  return useQuery({
    queryKey: recipeKeys.detail(id),
    queryFn: () => getRecipeById(id),
  });
}

// Score and missing ingredients for one recipe. Waits until `enabled` is true.
export function useRecipeMatch(id, ingredients, enabled = true) {
  return useQuery({
    queryKey: recipeKeys.match(id, ingredients),
    queryFn: () => matchRecipe(id, ingredients),
    enabled,
  });
}

// ---------- Writes ----------

// "Find Recipe" is an action the user triggers, so it is a mutation, not a query.
export function useFindRecipes() {
  return useMutation({ mutationFn: findMatchingRecipe });
}

// Ask the AI for a new recipe. Never retried automatically: each call costs money.
export function useGenerateRecipe() {
  return useMutation({ mutationFn: generateRecipe });
}

// After any change, refresh every recipe query so the lists stay correct.
function useInvalidateRecipes() {
  const queryClient = useQueryClient();

  return () => queryClient.invalidateQueries({ queryKey: recipeKeys.all });
}

export function useCreateRecipe() {
  const invalidate = useInvalidateRecipes();

  return useMutation({ mutationFn: createRecipe, onSuccess: invalidate });
}

export function useUpdateRecipe() {
  const invalidate = useInvalidateRecipes();

  return useMutation({
    mutationFn: ({ id, recipe }) => updateRecipe(id, recipe),
    onSuccess: invalidate,
  });
}

export function useDeleteRecipe() {
  const invalidate = useInvalidateRecipes();

  return useMutation({ mutationFn: deleteRecipe, onSuccess: invalidate });
}
