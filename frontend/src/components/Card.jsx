export default function Card({ title, icon, onClick, isActive = true }) {
  return (
    <div
      onClick={isActive ? onClick : undefined}
      className={`p-6 rounded-xl border flex flex-col items-center justify-center text-center transition-all min-h-[140px]
        ${isActive 
          ? 'bg-white shadow-sm hover:shadow-md cursor-pointer hover:-translate-y-1 border-gray-200' 
          : 'bg-gray-50 opacity-60 cursor-not-allowed border-gray-200'}`}
    >
      {icon && <div className="text-3xl mb-3">{icon}</div>}
      <h3 className={`text-lg font-bold ${isActive ? 'text-gray-800' : 'text-gray-500'}`}>
        {title}
      </h3>
    </div>
  );
}