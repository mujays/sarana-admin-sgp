/* eslint-disable react-hooks/exhaustive-deps */
import { Color } from "@tiptap/extension-color";
import Link from "@tiptap/extension-link";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import Underline from "@tiptap/extension-underline";
import Table from "@tiptap/extension-table";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import TableRow from "@tiptap/extension-table-row";
import TextAlign from "@tiptap/extension-text-align";
import { EditorContent, useEditor } from "@tiptap/react";
import { cn } from "@/lib/utils";
import TextStyle from "@tiptap/extension-text-style";
import { useEffect, useState } from "react";
import Toolbar from "./toolbar";
import { Indent } from "./indent";

const extensions = [
  Color,
  TextStyle,
  Underline,
  Indent.configure({
    types: ["listItem", "paragraph"],
    minLevel: 0,
    maxLevel: 8,
  }),
  Table.configure({
    resizable: true,
  }),
  TableRow,
  TableHeader,
  TableCell,

  Image.configure({
    inline: true,
  }),
  StarterKit.configure({
    bulletList: {
      keepMarks: true,
      keepAttributes: false,
    },
    orderedList: {
      keepMarks: true,
      keepAttributes: false,
    },
  }),
  Placeholder.configure({
    emptyEditorClass: "is-editor-empty",
    placeholder: "Write your content",
  }),
  Link.configure({
    protocols: ["ftp", "mailto"],
    openOnClick: false,
    autolink: true,
  }),
  TextAlign.configure({
    types: ["heading", "paragraph"],
  }),
];

function RichText({
  onChange,
  error,
  value,
}: {
  onChange: (val: string) => void;
  error?: string;
  value: string;
}) {
  const [bodyValue, setBodyValue] = useState(value);
  const editor = useEditor({
    extensions,
    content: bodyValue || "",
    onUpdate: (val) => {
      onChange(val.editor.getHTML());
      setBodyValue(val.editor.getHTML());
    },
  });

  useEffect(() => {
    setBodyValue(value);
  }, []);

  return (
    <div
      className={cn("bg-background rounded-lg outline-none", {
        "border border-destructive": error,
      })}
    >
      <div className="p-3">
        <Toolbar editor={editor} />
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

export default RichText;
