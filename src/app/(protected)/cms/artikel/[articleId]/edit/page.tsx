import FormCms from "@/components/pages/cms/artikel/form-cms";
import BodyContent from "@/components/shared/layout/body-content";

function EditArticle() {
  return (
    <BodyContent title="Edit Artikel">
      <FormCms title="Edit Artikeldd" type="ARTICLE" action="EDIT" />
    </BodyContent>
  );
}

export default EditArticle;
