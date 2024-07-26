"use client";

import BodyContent from "@/components/shared/layout/body-content";
import TransactionService from "@/services/transaction/transaction.service";
import { useQuery } from "@tanstack/react-query";

function DashboardKeuangan() {
  const {
    data: client,
    isLoading: isLoadingClient,
    isError: isErrorClient,
    isFetching: isFetchingClient,
    refetch: refetchClient,
  } = useQuery({
    queryKey: ["clientProfile"],
    queryFn: async () => {
      return await TransactionService.getProfile();
    },
  });
  return <BodyContent title={client?.data.nama || "..."}>Home</BodyContent>;
}

export default DashboardKeuangan;
