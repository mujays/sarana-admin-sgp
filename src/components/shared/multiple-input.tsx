import { PlusIcon, TrashIcon } from "lucide-react";
import { Input } from "./input";
import { useEffect, useState } from "react";
import { generateRandomAlphaNumeric } from "@/lib/utils";
import { Button } from "./button";

type Props = {
  label: string;
  value?: string[];
  placeholder: string;
  onChange: (value: string[]) => void;
  error?: string;
};

function MultipleInput({ label, value, placeholder, onChange, error }: Props) {
  const [listValue, setListValue] = useState(value ? value.map((val) => ({ id: generateRandomAlphaNumeric(6), value: val })) : []);
  const [inputValue, setInputValue] = useState("");
  const [errorMessage, setErrorMessage] = useState(error);

  const submitData = () => {
    if (inputValue) {
      const newData = { id: generateRandomAlphaNumeric(6), value: inputValue };
      setListValue((prev) => [newData, ...prev]);
      onChange([newData.value, ...listValue.map((v) => v.value)]);
      setErrorMessage("");
      setInputValue("");
    }
  };

  useEffect(() => {
    if (value) {
      setListValue(value.map((val) => ({ id: generateRandomAlphaNumeric(6), value: val })));
    }
  }, [value]);

  return (
    <div className="w-full space-y-3">
      <div className="space-y-1">
        <label>{label}</label>
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={placeholder}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                submitData();
                e.preventDefault();
              }
            }}
          />
          <Button asChild variant="violet">
            <div className="cursor-pointer" onClick={submitData}>
              <PlusIcon />
            </div>
          </Button>
        </div>
        <p className="text-sm text-destructive">{error || errorMessage}</p>
      </div>
      <div className="spaxe-y-3">
        {listValue.map((val, i) => (
          <div key={i} className="p-2 border-b-2 flex justify-between items-center">
            <p>{val.value}</p>
            <div
              onClick={() => {
                const hasDeletedList = listValue.filter((v) => v.id !== val.id);
                setListValue(hasDeletedList);
                onChange(hasDeletedList.map((val) => val.value));
              }}
              className="w-8 h-8 px-2 rounded-md flex justify-center items-center cursor-pointer bg-red-500 text-white"
            >
              <TrashIcon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MultipleInput;
