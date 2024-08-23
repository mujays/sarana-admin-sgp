import * as React from "react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shared/popover";

type ColorPopover = {
  children: React.ReactNode;
  options: string[];
  value: string;
  onChange: (val: string) => void;
};
function ColorPopover({ children, options, onChange, value }: ColorPopover) {
  return (
    <Popover>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent>
        <div className="grid grid-cols-8">
          {options.map((val, i) => (
            <div
              onClick={() => {
                onChange(val);
              }}
              key={i}
              className={cn("w-6 h-6 rounded-full cursor-pointer", {
                "border-4 border-primary": value === val,
              })}
              style={{
                backgroundColor: val,
              }}
            ></div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default ColorPopover;
