import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../api/auth";

// The logged-in account, or null for visitors.
export function useCurrentUser() {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: getCurrentUser,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
