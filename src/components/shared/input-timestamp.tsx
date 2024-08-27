import * as React from "react";

import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { ClockIcon } from "lucide-react";
import { Button } from "./button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

export interface InputProps {
  value?: string;
  onChange: (value: string) => void;
}

const InputTimestamp = React.forwardRef<HTMLInputElement, InputProps>(({ onChange, value = "00:00:00" }, ref) => {
  const [hour, setHour] = React.useState(value.split(":")[0]);
  const [minute, setMinute] = React.useState(value.split(":")[1]);
  const [second, setSecond] = React.useState(value.split(":")[2]);

  React.useEffect(() => {
    setHour(value.split(":")[0]);
    setMinute(value.split(":")[1]);
    setSecond(value.split(":")[2]);
  }, [value]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="form" className="w-full bg-background justify-start text-left font-normal">
          <ClockIcon className="mr-2 h-4 w-4" />
          <span id="start-time">
            {hour}:{minute}:{second}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <div className="grid grid-cols-3 gap-4 p-4">
          <div>
            <span>Jam</span>
            <Select
              value={hour}
              onValueChange={(val) => {
                setHour(val);
                onChange(val + ":" + minute + ":" + second);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Hour" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 24 }, (_, i) => {
                  const value = i < 10 ? `0${i}` : i.toString();
                  return (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
          <div>
            <span>Menit</span>
            <Select
              value={minute}
              onValueChange={(val) => {
                setMinute(val);
                onChange(hour + ":" + val + ":" + second);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Minute" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 60 }, (_, i) => {
                  const value = i < 10 ? `0${i}` : i.toString();
                  return (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
          <div>
            <span>Detik</span>
            <Select
              value={second}
              onValueChange={(val) => {
                setSecond(val);
                onChange(hour + ":" + minute + ":" + val);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Second" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 60 }, (_, i) => {
                  const value = i < 10 ? `0${i}` : i.toString();
                  return (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
});
InputTimestamp.displayName = "InputTimestamp";

export { InputTimestamp };
