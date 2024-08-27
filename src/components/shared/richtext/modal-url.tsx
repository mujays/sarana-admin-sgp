import { Button } from "@/components/shared/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/shared/dialog";
import { Input } from "@/components/shared/input";
import { Label } from "@/components/shared/label";
import { Editor } from "@tiptap/react";
import * as React from "react";

type ModalUrlProps = {
  children: React.ReactNode;
  editor: Editor;
  defaultValue?: string;
};

function ModalUrl({ children, editor, defaultValue = "" }: ModalUrlProps) {
  const [isOpenDialog, setOpenDialog] = React.useState(false);
  const [value, setValue] = React.useState(defaultValue || "");

  const openChangeWrapper = (value: boolean) => {
    setOpenDialog(value);
    setValue(defaultValue);
  };

  const handleSubmit = () => {
    if (value) {
      editor.chain().focus().extendMarkRange("link").setLink({ href: value }).run();
      setOpenDialog(false);
    }
  };

  return (
    <Dialog open={isOpenDialog} onOpenChange={openChangeWrapper}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>URL</DialogTitle>
        </DialogHeader>
        <div className="flex items-center space-x-2">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="link" className="sr-only">
              Link
            </Label>
            <Input
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
              }}
              placeholder="https://"
              id="link"
            />
          </div>
        </div>
        <DialogFooter className="sm:justify-start">
          {defaultValue && (
            <DialogClose asChild>
              <Button
                onClick={() => {
                  editor.chain().focus().unsetLink().run();
                }}
                type="button"
                variant="ghost"
              >
                Hapus
              </Button>
            </DialogClose>
          )}
          <Button onClick={handleSubmit}>Set URL</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ModalUrl;
