import { FaCheck } from "react-icons/fa";
import { FaX } from "react-icons/fa6";

function CheckComponents({ value }: { value: boolean }) {
  if (value) {
    return (
      <div className="bg-green-100 text-green-500 rounded-full w-6 h-6 flex justify-center items-center">
        <FaCheck />
      </div>
    );
  } else {
    return (
      <div className="bg-error rounded-full w-6 h-6 flex justify-center items-center">
        <FaX />
      </div>
    );
  }
}

export default CheckComponents;
