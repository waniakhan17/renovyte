import { Star } from "lucide-react";

const StarRating = ({ count = 5 }) => {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={20} className="text-white fill-white" />
      ))}
    </div>
  );
};

export default StarRating;
