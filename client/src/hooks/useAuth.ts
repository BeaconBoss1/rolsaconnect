import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";

interface AuthResponse {
  user: User | null;
}

export function useAuth() {
  const { data, isLoading } = useQuery<User | AuthResponse>({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  const user = data && "user" in data ? data.user : (data as User);

  return {
    user: user || null,
    isLoading,
    isAuthenticated: !!user,
  };
}
