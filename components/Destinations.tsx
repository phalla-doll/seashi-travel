import Image from 'next/image';
import { MapPin, ArrowRight } from 'lucide-react';

export default function Destinations() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mb-32">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[600px]">
        {/* Card 1 */}
        <div className="relative rounded-3xl overflow-hidden group cursor-pointer md:col-span-1 h-full">
          <Image src="https://picsum.photos/seed/beach/600/800" alt="Kelingking Beach" fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex justify-between items-end mb-2">
              <h3 className="text-xl font-display font-semibold">Kelingking Beach</h3>
              <div className="text-right">
                <div className="text-xl font-bold">$224</div>
                <div className="text-xs text-white/80">/ Person</div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-white/80">
              <MapPin className="w-4 h-4" /> Nusa Penida, Indonesia
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative rounded-3xl overflow-hidden group cursor-pointer md:col-span-1 h-full">
          <Image src="https://picsum.photos/seed/cabin/600/800" alt="Interlaken Holu" fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex justify-between items-end mb-2">
              <h3 className="text-xl font-display font-semibold">Interlaken Holu</h3>
              <div className="text-right">
                <div className="text-xl font-bold">$224</div>
                <div className="text-xs text-white/80">/ Person</div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-white/80">
              <MapPin className="w-4 h-4" /> Gentrisch, Switzerland
            </div>
          </div>
        </div>

        {/* Right Column (2 stacked cards) */}
        <div className="md:col-span-2 flex flex-col gap-6 h-full">
          {/* Top Card */}
          <div className="relative rounded-3xl overflow-hidden group cursor-pointer flex-1">
            <Image src="https://picsum.photos/seed/mountain/800/400" alt="Sprouce Mountain" fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="flex justify-between items-end mb-2">
                <h3 className="text-xl font-display font-semibold">Sprouce Mountain</h3>
                <div className="text-right">
                  <div className="text-xl font-bold">$224</div>
                  <div className="text-xs text-white/80">/ Person</div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm text-white/80">
                <MapPin className="w-4 h-4" /> West Virginia, United States
              </div>
            </div>
          </div>

          {/* Bottom Card */}
          <div className="relative rounded-3xl overflow-hidden group cursor-pointer flex-1">
            <Image src="https://picsum.photos/seed/lake/800/400" alt="Denali Mountain" fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="flex justify-between items-end mb-2">
                <h3 className="text-xl font-display font-semibold">Denali Mountain</h3>
                <div className="text-right">
                  <div className="text-xl font-bold">$224</div>
                  <div className="text-xs text-white/80">/ Person</div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm text-white/80">
                <MapPin className="w-4 h-4" /> Spokane, Washington
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="mt-6 bg-[#4A90E2] rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between text-white">
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <div className="text-5xl font-display font-bold">120+</div>
          <div className="text-sm font-medium leading-tight">
            Top Destination<br />In Global
          </div>
        </div>
        <button className="bg-white text-black px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors">
          Explore Destination <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
