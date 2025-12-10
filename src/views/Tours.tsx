import AddTour from "@/components/AddTour/AddTour";
import Pagination from "@/components/Pagination/Pagination";
import SearchField from "@/components/SearchField/SearchField";
import TourCard from "@/components/TourCard/TourCard";
import toursMockData from "@/mocks/tours.json";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";

export default function ToursPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  function handleChangePage(page: number) {
    setSearchParams((prev) => {
      prev.set("page", page.toString());
      return prev;
    });
  }

  const currentPage = useMemo(() => {
    return Number(searchParams.get("page") || "1");
  }, [searchParams]);

  const filteredTours = useMemo(
    () =>
      toursMockData.filter((tour) =>
        tour.title.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [searchTerm]
  );

  return (
    <div
      className="container inline"
      style={{ display: "flex", flexDirection: "column" }}
    >
      <SearchField
        onSearch={setSearchTerm}
        placeholder="جستجو از بین تورها..."
      />
      <div>
        {filteredTours.map((tour) => (
          <TourCard key={tour.trackId} {...tour} />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        onPageChange={handleChangePage}
        totalPages={12}
      />
      <AddTour inlineMode={filteredTours.length === 0} />
    </div>
  );
}
