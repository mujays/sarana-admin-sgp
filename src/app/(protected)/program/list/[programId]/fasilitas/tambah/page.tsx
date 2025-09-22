import FormFacility from "@/components/pages/program/form-facility";

export const metadata = {
  description: "Tambah Fasilitas",
  title: "Tambah Fasilitas",
};

function FormAdd() {
  return <FormFacility existingId={undefined} />;
}

export default FormAdd;
