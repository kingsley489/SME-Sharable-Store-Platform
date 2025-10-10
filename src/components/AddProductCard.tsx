interface AddProductCardProps {
  onClick: () => void;
}

function AddProductCard({ onClick }: AddProductCardProps) {
  return (
    <div 
      onClick={onClick}
      className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:bg-primary/5 transition-colors"
    >
      <svg className="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 4.5v15m7.5-7.5h-15" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span className="mt-2 text-sm font-semibold text-gray-600">Add New Product</span>
    </div>
  );
}

export default AddProductCard;