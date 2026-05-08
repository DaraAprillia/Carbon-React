import { createContext, useState } from "react";

export const IntensityContext = createContext();

export default function IntensityProvider({ children }) {
    const [nationalIntensity, setNationalIntensity] = useState(null);
    const [generationMix, setGenerationMix] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function fetchNationalIntensity() {
        setLoading(true);
        try {
            const response = await fetch("https://api.carbonintensity.org.uk/intensity");
            if (!response.ok) throw new Error(`Response status: ${response.status}`);
            const result = await response.json();
            setNationalIntensity(result.data[0]);
            setError(null);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function fetchGenerationMix() {
        setLoading(true);
        try {
            const response = await fetch("https://api.carbonintensity.org.uk/generation");
            if (!response.ok) throw new Error(`Response status: ${response.status}`);
            const result = await response.json();
            setGenerationMix(result.data);
            setError(null);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function fetchIntensityByDate(from, to) {
        setLoading(true);
        try {
            const url = to 
                ? `https://api.carbonintensity.org.uk/intensity/${from}/${to}`
                : `https://api.carbonintensity.org.uk/intensity/${from}`;
            const response = await fetch(url);
            if (!response.ok) throw new Error(`Response status: ${response.status}`);
            const result = await response.json();
            setError(null);
            return result.data;
        } catch (error) {
            setError(error.message);
            return [];
        } finally {
            setLoading(false);
        }
    }

    return (
        <IntensityContext.Provider value={{
            nationalIntensity,
            generationMix,
            loading,
            error,
            fetchNationalIntensity,
            fetchGenerationMix,
            fetchIntensityByDate
        }}>
            {children}
        </IntensityContext.Provider>
    );
}