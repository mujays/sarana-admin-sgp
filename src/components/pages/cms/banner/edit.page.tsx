import BodyContent from "@/components/shared/layout/body-content";
import FormCms from "../artikel/form-cms";

function EditBanner() {
  return (
    <BodyContent title="Edit Banner">
      <FormCms title="Edit Banner" type="BANNER" action="EDIT" />
    </BodyContent>
  );
}

export default EditBanner;
