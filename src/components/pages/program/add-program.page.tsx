import { Suspense } from "react";
import FormProgram from "./components/form-program";
import BodyContent from "@/components/shared/layout/body-content";

function AddProgram() {
  return (
    <Suspense>
      <BodyContent title="Tambah Program">
        <FormProgram />
      </BodyContent>
    </Suspense>
  );
}

export default AddProgram;
