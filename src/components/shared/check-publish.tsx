import { FaCheck, FaX } from "react-icons/fa6";

const CheckPublish = ({ value }: { value: boolean }) => {
  if (value) {
    return <FaCheck className="text-green-500 w-4 h-4" />;
  } else {
    return <FaX className="text-red-500 w-4 h-4" />;
  }
};

export default CheckPublish;
