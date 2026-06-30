export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 flex flex-col overflow-hidden">
      <div className="w-full h-44 bg-gray-200 animate-pulse" />
      <div className="p-6 space-y-3">
        <div className="h-5 bg-gray-200 rounded animate-pulse w-3/4" />
        <div className="h-4 bg-gray-200 rounded animate-pulse w-full" />
        <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6" />
        <div className="border-t pt-4 mt-4">
          <div className="h-6 bg-gray-200 rounded animate-pulse w-1/3 ml-auto" />
        </div>
      </div>
    </div>
  );
}
