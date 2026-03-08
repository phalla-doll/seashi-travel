import { MapPin, Calendar, Search } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <div className="px-4 md:px-8 max-w-7xl mx-auto w-full mb-20">
      <div className="relative rounded-[2rem] overflow-hidden h-[600px] flex flex-col justify-center px-8 md:px-16">
        <Image
          src="https://picsum.photos/seed/travelboat/1920/1080"
          alt="Beautiful travel destination"
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="relative z-10 max-w-2xl text-white mt-12">
          <h1 className="text-5xl md:text-7xl font-display font-semibold leading-[1.1] mb-6">
            Easy Planning for Your<br />
            <span className="font-bold">Dream Adventure!</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl leading-relaxed">
            Seashi keep our customers happy by offering a variety of choices. Find the quickest and most enjoyable way to plan your dream trip!
          </p>
          
          <div className="bg-white rounded-full p-2 flex items-center max-w-fit shadow-lg">
            <div className="flex items-center gap-3 px-6 py-2 border-r border-gray-200">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 font-medium">Location</span>
                <span className="text-sm font-semibold text-black">Zurich, Switzerland</span>
              </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-2">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 font-medium">Date</span>
                <span className="text-sm font-semibold text-black">Oct 17, 2024</span>
              </div>
            </div>
            <button className="bg-[#4A90E2] hover:bg-[#3A80D2] text-white p-4 rounded-full ml-2 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-8 md:left-16 right-8 md:right-16 flex justify-between items-end z-10">
          <div className="text-xs font-semibold tracking-widest text-white/80 uppercase">
            BAKED BY TURJA
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-[8px] text-center leading-tight text-white font-bold backdrop-blur-sm">ULTRA<br/>AWARD</div>
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-[8px] text-center leading-tight text-white font-bold backdrop-blur-sm">BEST<br/>CHOICE</div>
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-[8px] text-center leading-tight text-white font-bold backdrop-blur-sm">HYPER<br/>BEST</div>
          </div>
        </div>
      </div>
    </div>
  );
}
