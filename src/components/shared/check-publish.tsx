import { FaCheck, FaX } from "react-icons/fa6";

const CheckPublish = ({ value }: { value: boolean }) => {
  if (value) {
    return (
      <div className="bg-violet-300 rounded-full w-6 h-6 flex justify-center items-center">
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
};

export default CheckPublish;
