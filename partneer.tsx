import { Building, University, TrendingUp, Handshake, Coins, Shield } from "lucide-react";

const partners = [
  { icon: Building, name: "Partner 1" },
  { icon: University, name: "Partner 2" },
  { icon: TrendingUp, name: "Partner 3" },
  { icon: Handshake, name: "Partner 4" },
  { icon: Coins, name: "Partner 5" },
  { icon: Shield, name: "Partner 6" }
];

export default function Partners() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Unsere Partner
          </h2>
          <p className="text-gray-600">
            Unternehmen, mit denen wir zusammengearbeitet haben
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-60">
          {partners.map((partner, index) => {
            const IconComponent = partner.icon;
            return (
              <div 
                key={index}
                className="bg-gray-100 h-20 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <IconComponent className="text-gray-400 h-8 w-8" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
