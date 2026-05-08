import { useEffect, useState } from "react";
import { Spinner } from "flowbite-react";
import CardListComponent from "./components/CardListComponent";
import SearchComponent from "./components/SearchComponent";
import BannerComponent from "./components/BannerComponent";
import DropdownFilter from "./components/DropdownFilter";

export default function App() {
  const [dataCarbon, setDataCarbon] = useState([]);
  const [filter, setFilter] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  async function fetchCarbon() {
    try {
      const res = await fetch("https://api.escuelajs.co/api/v1/categories");
      const result = await res.json();
      const sliced = result.slice(0, 6);

      const mapped = sliced.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        intensity: {
          actual: Math.floor(Math.random() * 300),
          index:
            Math.random() > 0.7
              ? "high"
              : Math.random() > 0.4
              ? "moderate"
              : "low",
        },
        from: new Date().toISOString(),
        to: new Date(Date.now() + 30 * 60000).toISOString(),
      }));

      setDataCarbon(mapped);
      setFilter(mapped);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCarbon();
  }, []);

  useEffect(() => {
    const filtered = dataCarbon.filter((item) => {
      if (!item) return false;
      return item.name.toLowerCase().includes(search.toLowerCase());
    });
    setFilter(filtered);
  }, [search, dataCarbon]);

  const handleSort = (value) => {
    const sorted = [...filter].sort((a, b) => {
      if (value === "asc") return a.intensity?.actual - b.intensity?.actual;
      if (value === "desc") return b.intensity?.actual - a.intensity?.actual;
      return 0;
    });
    setFilter(sorted);
  };

  if (loading) {
    return (
      <div className="block mx-auto mt-50 w-100 text-center">
        <Spinner /> 
      </div>
    );
  }

  return (
    <div className="px-10">

      <BannerComponent />

      <div className="flex justify-between items-center my-6 gap-4">
        <SearchComponent
          onKeyUpAction={(e) => setSearch(e.target.value)}
        />

        <DropdownFilter handleSort={handleSort} />
      </div>

      <CardListComponent data={filter}>
        <div className="flex justify-between my-6">
          <h1 className="font-bold text-2xl">
            Carbon Intensity Data
          </h1>
        </div>
      </CardListComponent>

    </div>
  );
}