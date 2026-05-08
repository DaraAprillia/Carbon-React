import { useState } from "react";

const fuelConfig = {
    wind: { color: '#10b981', label: 'Angin', category: 'Terbarukan' },
    biomass: { color: '#10b981', label: 'Biomassa', category: 'Terbarukan' },
    nuclear: { color: '#f59e0b', label: 'Nuklir', category: 'Nuklir' },
    gas: { color: '#f97316', label: 'Gas', category: 'Fosil' },
    imports: { color: '#a855f7', label: 'Impor', category: 'Impor' },
};

export default function CardGenerationComponent({ data }) {
    const [hoveredFuel, setHoveredFuel] = useState(null);

    if (!data) return null;

    const sorted = [...data.generationmix].sort((a, b) => b.perc - a.perc);

    const renewablePercent = sorted
        .filter(f => fuelConfig[f.fuel]?.category === 'Terbarukan')
        .reduce((acc, f) => acc + f.perc, 0)
        .toFixed(1);

    return (
        <div className="border border-gray-900 rounded-lg p-5 flex-1">
            <div className="container mx-auto px-4 py-6 ">
                <h1 className="text-2xl font-bold mb-6">
                    Generation Mix
                </h1>

                <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex justify-between item-center text-xs mb-2">
                        <div className="bg-grey-600 px-3 py-1.5 rounded-lg border border-gray-500 text-gray-900 font-medium">
                            {new Date(data.from).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </div>
                        <div className="bg-green-100 px-3 py-1.5 rounded-lg text-green-700 font-medium">
                            {renewablePercent}% Terbarukan
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', height: 10, borderRadius: 999, overflow: 'hidden', gap: 1, marginBottom: 16 }}>
                    {sorted.filter(f => f.perc > 0.5).map(fuel => (
                        <div
                            key={fuel.fuel}
                            style={{
                                width: `${fuel.perc}%`,
                                background: fuelConfig[fuel.fuel]?.color || '#6b7280',
                                opacity: hoveredFuel === null || hoveredFuel === fuel.fuel ? 1 : 0.2,
                                transition: 'opacity 0.2s',
                                cursor: 'default'
                            }}
                            onMouseEnter={() => setHoveredFuel(fuel.fuel)}
                            onMouseLeave={() => setHoveredFuel(null)}
                            title={`${fuelConfig[fuel.fuel]?.label || fuel.fuel}: ${fuel.perc}%`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
