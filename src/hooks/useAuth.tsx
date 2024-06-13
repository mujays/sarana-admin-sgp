import AuthService from "@/services/auth/auth.service";
import { useQuery } from "@tanstack/react-query";

function useAuth() {
  const {
    data: user,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      return await AuthService.me({
        with: "roles",
      });
    },
  });
  return {
    user: user?.data,
    isLoading,
    isFetching,
    refetch,
    isError,
  };
}

export default useAuth;
