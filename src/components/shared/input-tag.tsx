import * as React from "react";

import { cn } from "@/lib/utils";

interface PropsTag {
  onChangeTag: (value: string[]) => void;
  valueTag?: string[];
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>, PropsTag {}

const InputTag = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, onChangeTag, valueTag = [], ...props }, ref) => {
  const [tags, setTags] = React.useState<string[]>(valueTag);
  const [inputValue, setInputValue] = React.useState<string>("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault();
      setTags([...tags, inputValue.trim()]);
      onChangeTag([...tags, inputValue.trim()]);
      setInputValue("");
    }
  };

  const handleRemoveTag = (index: number) => {
    const filterValue = tags.filter((_, i) => i !== index);
    setTags(filterValue);
    onChangeTag(filterValue);
  };

  React.useEffect(() => {
    setTags(valueTag);
  }, [valueTag]);

  return (
    <div className="flex flex-wrap gap-1 items-center border border-input bg-background rounded-md p-2">
      {tags.map((tag, index) => (
        <div key={index} className="flex items-center bg-secondary text-sm rounded-full px-3 py-1">
          {tag}
          <button type="button" className="ml-2 text-muted-foreground" onClick={() => handleRemoveTag(index)}>
            &times;
          </button>
        </div>
      ))}
      <input
        type={type}
        className={cn("flex h-10 border-none grow outline-none bg-transparent text-sm", className)}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        ref={ref}
        {...props}
      />
    </div>
  );
});
InputTag.displayName = "InputTag";

export { InputTag };
