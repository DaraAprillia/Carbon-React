import { Card } from "flowbite-react";
import { BsArrowUpCircle, BsArrowDownCircle } from "react-icons/bs";

export default function CardIntensityComponent({ data, onClick, title, region }) {
    const getIntensityStyle = (intensity) => {
        if (intensity < 120) {
            return { textColor: "text-green-600", badge: "bg-green-600", label: "Rendah" };
        }
        if (intensity < 200) {
            return { textColor: "text-yellow-600", badge: "bg-yellow-600", label: "Sedang" };
        }
        return { textColor: "text-red-600", badge: "bg-red-600", label: "Tinggi" };
    };

    if (!data) return null;

    const value = data.intensity?.actual ?? data.intensity?.forecast ?? 0;

    const style = getIntensityStyle(value);
    const TrendIcon = value > 150 ? BsArrowUpCircle : BsArrowDownCircle;

    return (
        <Card
            className="cursor-pointer border-gray-200 bg-white"
            onClick={onClick}
        >
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h3 className="text-lg font-semibold text-white">{title}</h3>
                    <h3 className="text-lg font-semibold text-white">
                        {region?.shortname}
                    </h3>
                    <p className="text-xs text-gray-500">
                        {region?.dnoregion}
                    </p>
                </div>
            </div> 

            <div className="flex items-baseline justify-between">
                <div>
                    <span className={`text-4xl font-bold ${style.textColor}`}>
                        {value}
                    </span>
                    <span className="text-sm text-white ml-1">gCO₂/kWh</span>
                </div>
                <TrendIcon className={`h-6 w-6 ${value > 150 ? 'text-red-500' : 'text-green-500'}`} />
            </div>

            <div className="flex items-center gap-2 mt-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${style.badge}`}>
                    {style.label}
                </span>
                <span className="text-xs text-white">
                    Index: {data.intensity?.index}
                </span>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex justify-between items-center text-xs">
                    <div className="bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 font-medium">
                    {new Date(data.from).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 font-medium">
                    {new Date(data.to).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </div>
                </div>
            </div>
        </Card>
    );
}