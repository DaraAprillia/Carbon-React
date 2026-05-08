import { useContext, useEffect, useState } from "react";
import { RegionContext } from "../contexts/RegionContext";
import CardIntensityComponent from "../components/CardIntensityComponent";
import ModalDetail from "../components/ModalDetail";
import SearchComponent from "../components/SearchComponent";
import DropdownFilter from "../components/DropdownFilter";
import { Spinner } from "flowbite-react";

export default function Regional() {
    const { regionalIntensity, fetchRegionalIntensity } = useContext(RegionContext);
    const [openModal, setOpenModal] = useState(false);
    const [selectedData, setSelectedData] = useState(null);
    const [search, setSearch] = useState("");
    const [sortOrder, setSortOrder] = useState(null); // tambah state sort

    useEffect(() => {
        fetchRegionalIntensity();
    }, []);

    const handleSort = (value) => {
        console.log("sort value:", value);
        console.log("data sample:", regionalIntensity?.[0]?.intensity);
        setSortOrder(value);
    };

    const filteredRegional = (regionalIntensity ?? [])
    .filter((region) =>
        region.shortname?.toLowerCase().includes(search.toLowerCase()) ||
        region.intensity?.index?.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
        const aVal = a.intensity?.forecast ?? a.intensity?.actual ?? 0;
        const bVal = b.intensity?.forecast ?? b.intensity?.actual ?? 0;
        if (sortOrder === "asc") return aVal - bVal;
        if (sortOrder === "desc") return bVal - aVal;
        return 0;
    });
    
    if (!regionalIntensity) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner size="xl" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-8">
            <h1 className="text-4xl font-bold text-center mb-10">Daftar Lengkap Regional Intensity</h1>

            <div className="flex justify-center gap-2 mb-5">
                <SearchComponent onKeyUpAction={(e) => setSearch(e.target.value)} />
                <DropdownFilter onClickAction={handleSort} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {filteredRegional.map((region, index) => (
                    <CardIntensityComponent
                        key={index}
                        data={{
                            intensity: region.intensity,
                            from: region.from,
                            to: region.to
                        }}
                        region={region}
                        onClick={() => {
                            setSelectedData({
                                intensity: region.intensity,
                                from: region.from,
                                to: region.to,
                                region: region
                            });
                            setOpenModal(true);
                        }}
                    />
                ))}
            </div>

            <ModalDetail
                openModal={openModal}
                handleClose={() => setOpenModal(false)}
                data={selectedData}
                title="Detail Regional Intensity Carbon"
            />
        </div>
    );
}