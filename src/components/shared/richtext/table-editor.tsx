import * as React from "react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared/popover";
import { Editor } from "@tiptap/react";
import { TbTableDown, TbTableExport, TbTableImport, TbTableMinus, TbTableOff, TbTablePlus, TbTableRow } from "react-icons/tb";

type TableEditor = {
  children: React.ReactNode;
  editor: Editor;
};
function TableEditor({ children, editor }: TableEditor) {
  return (
    <Popover>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent className="w-fit">
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            className={cn("w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md")}
            onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
          >
            <TbTablePlus size={20} />
          </button>
          <button
            type="button"
            className={cn("w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md")}
            onClick={() => editor.chain().focus().addRowBefore().run()}
          >
            <TbTableImport size={20} />
          </button>
          <button
            type="button"
            className={cn("w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md")}
            onClick={() => editor.chain().focus().deleteTable().run()}
          >
            <TbTableOff size={20} />
          </button>
          <button
            type="button"
            className={cn("w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md")}
            onClick={() => editor.chain().focus().addColumnBefore().run()}
          >
            <TbTableExport className="scale-y-[1] scale-x-[-1]" size={20} />
          </button>
          <button
            type="button"
            className={cn("w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md")}
            onClick={() => editor.chain().focus().mergeOrSplit().run()}
          >
            <TbTableRow size={20} />
          </button>
          <button
            type="button"
            className={cn("w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md")}
            onClick={() => editor.chain().focus().addColumnAfter().run()}
          >
            <TbTableExport size={20} />
          </button>
          <button
            type="button"
            className={cn("w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md")}
            onClick={() => editor.chain().focus().deleteColumn().run()}
          >
            <TbTableMinus size={20} />
          </button>
          <button
            type="button"
            className={cn("w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md")}
            onClick={() => editor.chain().focus().addRowAfter().run()}
          >
            <TbTableDown size={20} />
          </button>
          <button
            type="button"
            className={cn("w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md")}
            onClick={() => editor.chain().focus().deleteRow().run()}
          >
            <TbTableMinus className="scale-y-[1] scale-x-[-1]" size={20} />
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default TableEditor;
