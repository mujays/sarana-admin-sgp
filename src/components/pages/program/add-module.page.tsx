import BodyContent from "@/components/shared/layout/body-content";
import FormModule from "./components/module/form-module";

function AddModule() {
  return (
    <BodyContent title="Tambah Modul">
      <FormModule isEdit={false} />
    </BodyContent>
  );
}

export default AddModule;
