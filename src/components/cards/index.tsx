//Types
import { CardProps } from "./types"

export const Cards: React.FC<CardProps> = ({title, description}) => {
  return (
    <div className="flex flex-col gap-4 bg-white shadow-md rounded-lg p-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-bold text-black">{title}</h2>
        <p className="text-gray-500">Cards are a great way to display content in a compact format.</p>
        {description && <p className="text-gray-500">{description}</p>}
      </div>
    
    </div>
  );
}
export default Cards;