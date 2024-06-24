import * as React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Button } from "./button";
import { cn } from "@/lib/utils";

type FilterProps = {
  children: React.ReactNode;
  options: { value: number | null; label: string }[];
  value: { value: number | null; label: string };
  onChange: ({ label, value }: { value: number | null; label: string }) => void;
};
function Filter({ children, options, onChange, value }: FilterProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent>
        <div className="grid grid-cols-3 gap-4">
          {options.map((val, i) => (
            <div
              onClick={() => {
                onChange(val);
              }}
              key={i}
              className={cn("w-full text-center py-1 border rounded-full text-sm whitespace-nowrap cursor-pointer hover:bg-blue-300 transition-all", {
                "bg-primary text-primary-foreground": value.value === val.value,
              })}
            >
              {val.label}
            </div>
          ))}
        </div>
        <div className="flex justify-center pt-3 border-t mt-3">
          <Button size="sm">Apply Now</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default Filter;
