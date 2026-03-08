import { Hexagon, Layers, Square, Circle, Triangle, Octagon } from 'lucide-react';

export default function LogoCloud() {
  const logos = [
    { name: 'Netdot', icon: Hexagon },
    { name: 'Sparkweb', icon: Layers },
    { name: 'Pixelpath', icon: Square },
    { name: 'CodeLine', icon: Circle },
    { name: 'Digitech', icon: Triangle },
    { name: 'Codelink', icon: Octagon },
  ];

  return (
    <div className="max-w-7xl mx-auto px-8 py-12 mb-12">
      <div className="flex flex-wrap justify-between items-center gap-8 opacity-60 grayscale">
        {logos.map((logo, i) => {
          const Icon = logo.icon;
          return (
            <div key={i} className="flex items-center gap-2 text-xl font-bold font-display text-gray-800">
              <Icon className="w-8 h-8 fill-current" />
              {logo.name}
            </div>
          );
        })}
      </div>
    </div>
  );
}
