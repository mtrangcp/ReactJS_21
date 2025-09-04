export default function Bai05() {
  return (
    <div className="h-70 w-70 bg-blue-100 rounded-[10px] m-4 p-6">
      <div className="w-full h-full bg-blue-300 p-10 font-bold text-gray-600 relative">
        Relative Parent
        <button className="bg-blue-700 text-white py-1 px-3 rounded-md absolute bottom-0 left-0">
          Absolute Child
        </button>
      </div>
    </div>
  );
}
