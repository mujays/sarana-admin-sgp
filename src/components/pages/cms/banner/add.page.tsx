import BodyContent from "@/components/shared/layout/body-content";
import FormCms from "../artikel/form-cms";

function AddBanner() {
  return (
    <BodyContent title="Tambah Banner">
      <FormCms title="Tambah Banner" type="BANNER" action="ADD" />
    </BodyContent>
  );
}

export default AddBanner;
