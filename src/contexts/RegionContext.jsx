import { createContext, useState } from "react";

export const RegionContext = createContext();

// Data region ID dari dokumentasi API
export const regionData = {
    1: "North Scotland",
    2: "South Scotland",
    3: "North West England",
    4: "North East England",
    5: "Yorkshire",
    6: "North Wales & Merseyside",
    7: "South Wales",
    8: "West Midlands",
    9: "East Midlands",
    10: "East England",
    11: "South West England",
    12: "South England",
    13: "London",
    14: "South East England",
    15: "England",
    16: "Scotland",
    17: "Wales",
    18: "Great Britain"
};

export default function RegionProvider({ children }) {
    const [regionalIntensity, setRegionalIntensity] = useState(null);
    const [selectedRegion, setSelectedRegion] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function fetchRegionalIntensity() {
        setLoading(true);
        try {
            const response = await fetch("https://api.carbonintensity.org.uk/regional");
            if (!response.ok) throw new Error(`Response status: ${response.status}`);
            const result = await response.json();
            
            const data = result.data[0];
            
            const regionsWithTime = data.regions.map(region => ({
                ...region,
                from: data.from,
                to: data.to
            }));
            
            setRegionalIntensity(regionsWithTime);
            setError(null);
        } catch (error) {
            console.error("Error fetching regional:", error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function fetchRegionById(regionId) {
        setLoading(true);
        try {
            const response = await fetch(`https://api.carbonintensity.org.uk/regional/regionid/${regionId}`);
            if (!response.ok) throw new Error(`Response status: ${response.status}`);
            const result = await response.json();
            
            const data = result.data[0];
            const regionData = {
                ...data.regions[0],
                from: data.from,
                to: data.to
            };
            
            setSelectedRegion(regionData);
            setError(null);
        } catch (error) {
            console.error("Error fetching region by id:", error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <RegionContext.Provider value={{
            regionalIntensity,
            selectedRegion,
            loading,
            error,
            regionData,
            fetchRegionalIntensity,
            fetchRegionById,
            setSelectedRegion
        }}>
            {children}
        </RegionContext.Provider>
    );
}