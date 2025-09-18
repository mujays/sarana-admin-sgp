import FormFacility from "../../tambah/page";

export const metadata = {
  description: "Edit Fasilitas",
  title: "Edit Fasilitas",
};

export default function EditFacility({
  params: { facId },
}: {
  params: { programId: string; facId: string };
}) {
  return <FormFacility existingId={parseInt(facId as string)} />;
}
