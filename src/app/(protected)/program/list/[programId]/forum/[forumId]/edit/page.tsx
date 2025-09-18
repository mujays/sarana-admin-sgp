import FormForum from "@/components/pages/program/form-forum";

export const metadata = {
  description: "Edit Forum",
  title: "Edit Forum",
};

export default function EditForum({
  params: { forumId },
}: {
  params: { programId: string; forumId: string };
}) {
  return <FormForum existingId={parseInt(forumId as string)} />;
}
