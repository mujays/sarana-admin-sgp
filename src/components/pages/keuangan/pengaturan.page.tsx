"use client";
import BodyContent from "@/components/shared/layout/body-content";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import ClientForm from "./components/client-form";
import AppsForm from "./components/apps-form";

function PengaturanPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return (
    <BodyContent title="Pengaturan">
      <div className="space-y-3">
        <p className="text-xl font-semibold">Pengaturan Client</p>
        <div className="p-3 bg-background shadow rounded">
          <ClientForm />
        </div>
        <p className="text-xl font-semibold">Pengaturan Client</p>
        <div className="p-3 bg-background shadow rounded">
          <AppsForm />
        </div>
      </div>
    </BodyContent>
  );
}

export default PengaturanPage;
