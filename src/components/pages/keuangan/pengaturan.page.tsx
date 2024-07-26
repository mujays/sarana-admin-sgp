"use client";
import BodyContent from "@/components/shared/layout/body-content";
import ClientForm from "./components/client-form";
import AppsForm from "./components/apps-form";

function PengaturanPage() {
  return (
    <BodyContent title="Pengaturan">
      <div className="space-y-3">
        <p className="text-xl font-semibold">Fee</p>
        <div className="p-3 bg-background shadow rounded">
          <AppsForm />
        </div>
        <p className="text-xl font-semibold">Pengaturan Client</p>
        <div className="p-3 bg-background shadow rounded">
          <ClientForm />
        </div>
      </div>
    </BodyContent>
  );
}

export default PengaturanPage;
