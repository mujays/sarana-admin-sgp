import * as React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Button } from "./button";
import { Avatar, AvatarImage } from "./avatar";
import { cn } from "@/lib/utils";

type FilterProps = {
  children: React.ReactNode;
  options: string[];
  value: string;
  onChange: (val: string) => void;
  onClose: () => void;
  save?: () => Promise<void>;
};
function AvatarChange({ children, options, onChange, value, onClose, save }: FilterProps) {
  const [loading, setLoading] = React.useState(false);

  return (
    <Popover
      onOpenChange={(val) => {
        if (!val) {
          onClose();
        }
      }}
    >
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent>
        <div className="grid grid-cols-3 gap-4 justify-center items-center">
          {options.map((val, i) => (
            <div key={i} className="flex justify-center">
              <Avatar
                onClick={() => {
                  onChange(val);
                }}
                className={cn("w-20 h-20 border-gray-400 border relative cursor-pointer", {
                  "border-4 border-blue-500": val === value,
                })}
              >
                <AvatarImage src={val} alt="avatar" />
              </Avatar>
            </div>
          ))}
        </div>
        {save && (
          <div className="flex justify-center pt-3 border-t mt-3">
            <Button
              disabled={loading}
              size="sm"
              onClick={async () => {
                setLoading(true);
                if (save) {
                  await save();
                }
                setLoading(false);
              }}
            >
              {loading ? "Loading" : "Save"}
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

export default AvatarChange;
