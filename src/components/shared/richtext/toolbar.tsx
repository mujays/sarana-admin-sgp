import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shared/select";
import { cn } from "@/lib/utils";
import { Editor } from "@tiptap/react";
import {
  FaAlignCenter,
  FaAlignJustify,
  FaAlignLeft,
  FaAlignRight,
  FaBold,
  FaImage,
  FaItalic,
  FaLink,
  FaListOl,
  FaListUl,
  FaQuoteLeft,
  FaRedo,
  FaTable,
  FaUnderline,
  FaUndo,
} from "react-icons/fa";
import ModalUrl from "./modal-url";
import ButtonToolbar from "./button-toolbar";
import { Separator } from "@/components/shared/separator";
import ColorPopover from "./color-popover";
import { MdOutlineFormatColorText } from "react-icons/md";
import ModalImage from "./modal-image";
import TableEditor from "./table-editor";
import { Indent } from "lucide-react";

function Toolbar({ editor }: { editor: Editor | null }) {
  // const { editor } = useCurrentEditor();

  if (!editor) {
    return null;
  }
  // * Paragraph
  const paragraphHandler = (val: string) => {
    switch (val) {
      case "paragraph":
        editor.chain().focus().setParagraph().run();
        break;
      case "head1":
      case "head2":
      case "head3":
      case "head4":
      case "head5":
      case "head6":
        const level = parseInt(val[val.length - 1]) as any;
        editor.chain().focus().toggleHeading({ level }).run();
        break;
      default:
        break;
    }
  };
  const getValueParagraph = (): string | undefined => {
    const headings = ["head1", "head2", "head3", "head4", "head5", "head6"];
    for (const heading of headings) {
      const level = parseInt(heading[heading.length - 1]);
      if (editor.isActive("heading", { level })) {
        return heading;
      }
    }
    if (editor.isActive("paragraph")) {
      return "paragraph";
    }
  };

  // * Link

  return (
    <div className="border-b pb-1 mb-3 flex flex-wrap gap-2 items-center">
      <Select value={getValueParagraph()} onValueChange={paragraphHandler}>
        <SelectTrigger className="w-[180px] h-8 text-sm">
          <SelectValue placeholder="Theme" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="paragraph">Paragraph</SelectItem>
          <SelectItem value="head1">Heading 1</SelectItem>
          <SelectItem value="head2">Heading 2</SelectItem>
          <SelectItem value="head3">Heading 3</SelectItem>
          <SelectItem value="head4">Heading 4</SelectItem>
          <SelectItem value="head5">Heading 5</SelectItem>
          <SelectItem value="head6">Heading 6</SelectItem>
        </SelectContent>
      </Select>

      <button
        type="button"
        className={cn(
          "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md",
          {
            "text-primary-foreground bg-primary": editor.isActive("bold"),
          }
        )}
        onClick={() => editor.chain().focus().toggleBold().run()}
        disabled={!editor.can().chain().focus().toggleBold().run()}
      >
        <FaBold size={12} />
      </button>
      <button
        type="button"
        className={cn(
          "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md",
          {
            "text-primary-foreground bg-primary": editor.isActive("italic"),
          }
        )}
        onClick={() => editor.chain().focus().toggleItalic().run()}
        disabled={!editor.can().chain().focus().toggleItalic().run()}
      >
        <FaItalic size={12} />
      </button>
      <button
        type="button"
        className={cn(
          "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md",
          {
            "text-primary-foreground bg-primary": editor.isActive("underline"),
          }
        )}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        disabled={!editor.can().chain().focus().toggleUnderline().run()}
      >
        <FaUnderline size={12} />
      </button>
      <ModalUrl
        editor={editor}
        defaultValue={editor.getAttributes("link").href}
      >
        <button
          type="button"
          className={cn(
            "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md",
            {
              "text-primary-foreground bg-primary": editor.isActive("link"),
            }
          )}
        >
          <FaLink size={12} />
        </button>
      </ModalUrl>
      <button
        type="button"
        className={cn(
          "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md",
          {
            "text-primary-foreground bg-primary": editor.isActive("bulletList"),
          }
        )}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <FaListUl size={12} />
      </button>
      <ButtonToolbar
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        icon={<FaListOl size={12} />}
        isActive={editor.isActive("orderedList")}
      />
      <Separator orientation="vertical" className="h-5" />
      <ButtonToolbar
        onClick={() => editor.chain().focus().setTextAlign("left").run()}
        icon={<FaAlignLeft size={12} />}
        isActive={editor.isActive({ textAlign: "left" })}
      />
      <ButtonToolbar
        onClick={() => editor.chain().focus().setTextAlign("center").run()}
        icon={<FaAlignCenter size={12} />}
        isActive={editor.isActive({ textAlign: "center" })}
      />
      <ButtonToolbar
        onClick={() => editor.chain().focus().setTextAlign("right").run()}
        icon={<FaAlignRight size={12} />}
        isActive={editor.isActive({ textAlign: "right" })}
      />
      <ButtonToolbar
        onClick={() => editor.chain().focus().setTextAlign("justify").run()}
        icon={<FaAlignJustify size={12} />}
        isActive={editor.isActive({ textAlign: "justify" })}
      />
      <ButtonToolbar
        onClick={() => editor.chain().indent().run()}
        icon={<Indent size={12} />}
        isActive={editor.isActive({ textAlign: "justify" })}
      />
      <Separator orientation="vertical" className="h-5" />
      <ColorPopover
        onChange={(val) => {
          editor.chain().focus().setColor(val).run();
        }}
        options={[
          "#000000",
          "#FF3232",
          "#5DD4A2",
          "#F7B731",
          "#40E0D0",
          "#37006C",
          "#FF00FF",
          "#4C5966",
        ]}
        value={editor.getAttributes("textStyle").color || "#000000"}
      >
        <button
          type="button"
          className={cn(
            "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md"
          )}
        >
          <MdOutlineFormatColorText size={12} />
        </button>
      </ColorPopover>
      <ModalImage editor={editor}>
        <button
          type="button"
          className={cn(
            "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md"
          )}
        >
          <FaImage size={12} />
        </button>
      </ModalImage>
      <button
        type="button"
        className={cn(
          "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md",
          {
            "text-primary-foreground bg-primary": editor.isActive("blockquote"),
          }
        )}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        disabled={!editor.can().chain().focus().toggleBlockquote().run()}
      >
        <FaQuoteLeft size={12} />
      </button>
      <TableEditor editor={editor}>
        <button
          type="button"
          className={cn(
            "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md"
          )}
        >
          <FaTable size={12} />
        </button>
      </TableEditor>
      <button
        type="button"
        className={cn(
          "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md disabled:opacity-30"
        )}
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
      >
        <FaUndo size={12} />
      </button>
      <button
        type="button"
        className={cn(
          "w-5 h-5 flex cursor-pointer hover:bg-blue-300 transition-colors justify-center items-center rounded-md disabled:opacity-30"
        )}
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
      >
        <FaRedo size={12} />
      </button>
    </div>
  );
}

export default Toolbar;
