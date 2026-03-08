import Image from 'next/image';

export default function CTABanner() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mb-32">
      <div className="relative rounded-[2rem] overflow-hidden h-[400px] flex items-center px-8 md:px-16">
        <Image 
          src="https://picsum.photos/seed/ocean/1920/600" 
          alt="Ocean view" 
          fill 
          className="object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 max-w-2xl text-white">
          <h2 className="text-4xl md:text-6xl font-display font-semibold leading-tight mb-4">
            Prepared to Start Your<br />Next Journey?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-xl">
            Discover the fastest and most enjoyable way to plan your dream trip! with practical and intuitive solutions
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#4A90E2] hover:bg-[#3A80D2] text-white px-8 py-3 rounded-full font-medium transition-colors">
              Booking Now
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border border-white/30 px-8 py-3 rounded-full font-medium transition-colors">
              Explore More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
