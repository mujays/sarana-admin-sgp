"use client";

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/shared/dialog";
import * as React from "react";
import { Button } from "./button";

type ModalAsyncProps = {
  children: React.ReactNode;
  trigger: React.ReactNode;
  onConfirm: () => Promise<void>;
  title: string;
  description?: string;
};

function ModalAsync({ children, onConfirm, title, description, trigger }: ModalAsyncProps) {
  const [isOpenDialog, setOpenDialog] = React.useState(false);
  const [isLoading, setLoading] = React.useState(false);

  const openChangeWrapper = (value: boolean) => {
    setOpenDialog(value);
  };

  return (
    <Dialog open={isOpenDialog} onOpenChange={openChangeWrapper}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div>{children}</div>
        <DialogFooter className="flex flex-col items-center md:flex-row gap-3 md:gap-0">
          <Button variant="secondary" className="w-20 text-foreground" size="sm" onClick={() => setOpenDialog(false)}>
            Batal
          </Button>
          <Button
            disabled={isLoading}
            onClick={async () => {
              try {
                setLoading(true);
                await onConfirm();
                setOpenDialog(false);
              } catch (error) {
                console.error(error);
              } finally {
                setLoading(false);
              }
            }}
            variant="default"
            size="sm"
            className="w-20"
          >
            {isLoading ? "Loading" : "Simpan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ModalAsync;
