import { cn } from "@/lib/utils";
import { IoStarSharp } from "react-icons/io5";
import { IoStarOutline } from "react-icons/io5";

const Rating = ({value, className}) => {
  return (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={cn("text-yellow-500 text-sm", className)}
        >
          {star <= value ? <IoStarSharp /> : <IoStarOutline />}
        </span>
      ))}
    </div>
  );
};
export default Rating;
