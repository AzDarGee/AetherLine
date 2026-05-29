export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-8 w-full max-w-7xl mx-auto text-center space-y-6">
      <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#2B3A4F] tracking-tight">
        Map your lineage. <br/> Preserve your heritage.
      </h1>
      <p className="text-lg md:text-xl text-[#4A5D75] max-w-2xl font-light">
        AetherLine is an offline-ready, collaborative platform designed to archive and share your family's history across generations.
      </p>
      
      <div className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {/* Placeholder cards for features */}
        {['Real-Time Tree Builder', 'High-Res Archives', 'AI Photo Restoration', 'Encrypted Sharing'].map((feature) => (
          <div key={feature} className="p-6 rounded-2xl bg-white shadow-sm border border-[#E4DFD5] text-left hover:border-[#2B3A4F] transition-colors cursor-pointer">
            <h3 className="font-medium text-[#2B3A4F]">{feature}</h3>
            <p className="text-sm text-[#4A5D75] mt-2">Access and manage seamlessly starting here.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
