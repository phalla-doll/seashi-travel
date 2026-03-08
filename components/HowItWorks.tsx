import Image from 'next/image';
import { Circle } from 'lucide-react';

export default function HowItWorks() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mb-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-block border border-gray-200 rounded-full px-4 py-1.5 text-sm font-medium text-gray-600 mb-6">
            How we works ?
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-semibold leading-tight mb-6">
            The journey is more<br />important than the goal.
          </h2>
          <p className="text-gray-500 mb-10 text-lg">
            Join more than 1 billion guests who've found getaways in over 220 countries and destinations.
          </p>

          <div className="space-y-6">
            {/* Item 1 */}
            <div className="flex gap-4">
              <div className="mt-1">
                <div className="w-5 h-5 rounded-full border-4 border-[#4A90E2] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#4A90E2] rounded-full" />
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold font-display mb-2">01/ Enjoy some flexibility</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Whether you're going on a business trip or relocating to a new city, find homes and boutique hotels with 5-star reviews from other business travelers. From our secure payment system to reviews from prior guests—Airbnb is designed with safety in mind.
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex gap-4 items-center opacity-50">
              <Circle className="w-5 h-5 text-gray-300" />
              <h4 className="text-lg font-semibold font-display">02/ More than 7M active listings</h4>
            </div>

            {/* Item 3 */}
            <div className="flex gap-4 items-center opacity-50">
              <Circle className="w-5 h-5 text-gray-300" />
              <h4 className="text-lg font-semibold font-display">03/ 100+ filters for tailored stays</h4>
            </div>
          </div>
        </div>

        <div className="relative h-[600px] rounded-[2rem] overflow-hidden">
          <Image 
            src="https://picsum.photos/seed/resort/800/1000" 
            alt="Resort over water" 
            fill 
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  );
}
