import { useContext, useEffect, useState } from "react";
import { IntensityContext } from "../contexts/IntensityContext";
import { RegionContext } from "../contexts/RegionContext";
import BannerComponent from "../components/BannerComponent";
import CardIntensityComponent from "../components/CardIntensityComponent";
import CardGenerationComponent from "../components/CardGenerationComponent";
import ModalDetail from "../components/ModalDetail";
import { Spinner } from "flowbite-react";
import { Link } from "react-router-dom";
import { Button } from "flowbite-react";

export default function Home() {
    const { nationalIntensity, generationMix, loading, fetchNationalIntensity, fetchGenerationMix } = useContext(IntensityContext);
    const { regionalIntensity, fetchRegionalIntensity } = useContext(RegionContext);
    const [openModal, setOpenModal] = useState(false);
    const [selectedData, setSelectedData] = useState(null);
    const [sortedRegional, setSortedRegional] = useState([]);

    useEffect(() => {
        fetchNationalIntensity();
        fetchGenerationMix();
        fetchRegionalIntensity();
    }, []);

    useEffect(() => {
        if (regionalIntensity) {
            setSortedRegional(regionalIntensity);
        }
    }, [regionalIntensity]);

    if (loading && !nationalIntensity) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner size="xl" />
            </div>
        );
    }

    return (
        <div className="block mx-auto w-4xl">

            <div className="container mx-auto px-4 pt-4">
                <BannerComponent />
               <br />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {nationalIntensity && (
                        <CardIntensityComponent
                            data={nationalIntensity}
                            title="National Intensity Carbon"
                            onClick={() => {
                                setSelectedData(nationalIntensity);
                                setOpenModal(true);
                            }}
                        />
                    )}
                    {generationMix && (
                        <CardGenerationComponent data={generationMix} />
                    )}
                </div>

                {sortedRegional.length > 0 && (
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <h2 className="text-xl font-bold text-gray-800">Regional Intensity</h2>
                            <Link to="/regional">
                                <Button color="green">Selengkapnya</Button>
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                            {sortedRegional.slice(0,6).map((region, index) => (
                                <CardIntensityComponent
                                    key={region.shortname}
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
                    </div>
                )}

                <ModalDetail
                    openModal={openModal}
                    handleClose={() => setOpenModal(false)}
                    data={selectedData}
                    title={selectedData?.region?.shortname ? `Detail Regional Intensity Carbon` : "Detail National Intensity Carbon"}
                />
            </div>
        </div>
    );
}