import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 mb-32 text-center">
      <h2 className="text-4xl font-display font-semibold mb-4">Frequently Asked<br />Question</h2>
      <p className="text-gray-500 mb-12">If you have difficulty or confusion with our application you can ask it</p>

      <div className="text-left space-y-6">
        {/* Item 1 */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex justify-between items-center cursor-pointer mb-2">
            <h4 className="text-lg font-semibold font-display">Seashi Trip?</h4>
            <Minus className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-gray-500 text-sm leading-relaxed pr-8">
            Options like self check-in or booking an entire home allow you to interact with your Host mainly through in-web messaging—you can message them anytime if something comes up.
          </p>
        </div>

        {/* Item 2 */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex justify-between items-center cursor-pointer mb-2">
            <h4 className="text-lg font-semibold font-display">2. What is Seashi and how does it work?</h4>
            <Plus className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-gray-500 text-sm leading-relaxed pr-8 mt-2">
            We verify personal profiles and listings to make sharing easy, enjoyable, and safe for millions of Hosts and travelers worldwide. Visit our Help Center to get additional answers to your questions
          </p>
        </div>

        {/* Item 3 */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex justify-between items-center cursor-pointer mb-2">
            <h4 className="text-lg font-semibold font-display">How do I use search filters?</h4>
            <Plus className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-gray-500 text-sm leading-relaxed pr-8 mt-2">
            It's easy to use our search filters to only show the listings that have the features you need. Learn more about <a href="#" className="underline">using search filters</a> and discover more <a href="#" className="underline">flexible ways to search</a>.
          </p>
        </div>

        {/* Item 4 */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex justify-between items-center cursor-pointer mb-2">
            <h4 className="text-lg font-semibold font-display">What if I need to cancel due to a problem with the listing or Host?</h4>
            <Plus className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-gray-500 text-sm leading-relaxed pr-8 mt-2">
            In most cases, you can resolve any issues directly by messaging your host. If they can't help, simply contact Seashi within 24 hours of discovering the issue. <a href="#" className="underline">Learn more</a>
          </p>
        </div>
      </div>
    </div>
  );
}
