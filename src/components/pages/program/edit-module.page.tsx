import BodyContent from "@/components/shared/layout/body-content";
import FormModule from "./components/module/form-module";

function EditModule() {
  return (
    <BodyContent title="Edit Modul">
      <FormModule isEdit />
    </BodyContent>
  );
}

export default EditModule;
