"use client";

import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/shared/dialog";
import * as React from "react";
import { Button } from "./button";
import { Loader2Icon, X } from "lucide-react";
import errorResponse from "@/lib/error";

type ModalAsyncProps = {
  children: React.ReactNode;
  trigger: React.ReactNode;
  onConfirm: () => Promise<void>;
  onClose?: () => void;
  title: string;
  description?: string;
};

function ModalAsync({ children, onConfirm, title, description, trigger, onClose }: ModalAsyncProps) {
  const [isOpenDialog, setOpenDialog] = React.useState(false);
  const [isLoading, setLoading] = React.useState(false);

  return (
    <Dialog open={isOpenDialog}>
      <DialogTrigger
        asChild
        onClick={() => {
          setOpenDialog(true);
        }}
      >
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-[44rem] lg:max-w-[50rem] max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div>{children}</div>
        <div className="flex justify-end items-center gap-3">
          <Button
            variant="secondary"
            className="w-20 text-foreground"
            size="sm"
            onClick={() => {
              onClose && onClose();
              setOpenDialog(false);
            }}
          >
            Batal
          </Button>
          <Button
            disabled={isLoading}
            onClick={async () => {
              try {
                setLoading(true);
                await onConfirm();
                onClose && onClose();
                setOpenDialog(false);
              } catch (error: any) {
                errorResponse(error);
                console.error(error);
              } finally {
                setLoading(false);
              }
            }}
            variant="default"
            size="sm"
            className="w-20"
            type="submit"
          >
            {isLoading ? <Loader2Icon className="animate-spin" /> : "Simpan"}
          </Button>
        </div>
        <DialogClose
          onClick={() => {
            onClose && onClose();
            setOpenDialog(false);
          }}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

export default ModalAsync;
