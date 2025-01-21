import BodyContent from "@/components/shared/layout/body-content";
import FormCms from "./form-cms";

function AddArticle() {
  return (
    <BodyContent title="Tambah Artikel">
      <FormCms title="Tambah Artikel" type="ARTICLE" action="ADD" />
    </BodyContent>
  );
}

export default AddArticle;
