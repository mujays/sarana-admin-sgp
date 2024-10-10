"use client";
import BodyContent from "@/components/shared/layout/body-content";
import FormAddOns from "./form-add-ons";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import AddOnsService from "@/services/addons/addons.service";
import { Loader2Icon } from "lucide-react";

function EditAddOns() {
  const { moduleId, programId, addOnsId } = useParams();
  const {
    data: addOns,
    isLoading: loading,
    isError,
    isFetching,
  } = useQuery({
    queryKey: ["addOnsDetail", addOnsId],
    queryFn: async () => {
      return (
        await AddOnsService.getOne(+addOnsId, {
          with: "module",
        })
      ).data;
    },
  });

  return (
    <BodyContent title="Edit Add Ons">
      {loading ? (
        <div className="flex justify-center py-10">
          <Loader2Icon className="animate-spin w-5 h-5" />
        </div>
      ) : isError && !isFetching ? (
        <div className="text-center py-10">Add Ons Tidak Ditemukan</div>
      ) : addOns ? (
        <FormAddOns addOns={addOns} />
      ) : (
        <div className="text-center py-10">Add Ons Tidak Ditemukan</div>
      )}
    </BodyContent>
  );
}

export default EditAddOns;
