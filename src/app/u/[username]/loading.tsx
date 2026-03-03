export default function Loading() {
  return (
    <div
      className="min-h-screen bg-black overflow-x-hidden"
      style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
    >
      <div className="max-w-sm mx-auto">
        {/* Hero skeleton */}
        <div className="pb-6 bg-linear-to-b from-[#1a1a1a] to-black">
          <div className="flex justify-center">
            <div className="w-28 h-28 rounded-full bg-[#222] animate-pulse mt-12" />
          </div>
          <div className="w-44 h-6 bg-[#1a1a1a] animate-pulse rounded-lg mx-auto mt-4" />
          <div className="w-32 h-4 bg-[#1a1a1a] animate-pulse rounded-lg mx-auto mt-2" />
          <div className="w-28 h-4 bg-[#1a1a1a] animate-pulse rounded-lg mx-auto mt-2" />
        </div>

        {/* Button skeleton */}
        <div className="mx-6 mt-6 h-14 bg-[#1a1a1a] animate-pulse rounded-full" />

        {/* Icons skeleton */}
        <div className="flex justify-center gap-3 mt-6 px-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-12 h-12 rounded-full bg-[#1a1a1a] animate-pulse" />
          ))}
        </div>

        {/* Cards skeleton */}
        <div className="px-4 mt-6 flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-18 bg-[#111] animate-pulse rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
