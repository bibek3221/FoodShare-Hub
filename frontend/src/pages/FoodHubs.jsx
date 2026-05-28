import React, { useEffect, useState } from "react";
import FoodPantryInfo from "../components/FoodCard/food-pantry-info";
import axios from "axios";
import Breadcrumps from "../components/Breadcrumps";
import Loader from "../components/Loader/Loader"; // Assuming Loader is a separate component

const FoodHubs = () => {
  const [mydata, setMydata] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [isLoading, setIsLoading] = useState(true); // Loader state

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Enables smooth scrolling
    });
    const fetchData = async () => {
      const startTime = Date.now(); // Start tracking time
      try {
        const res = await axios.get("http://localhost:5000/foodcenters");
        const currentDate = new Date();
        const futureCenters = res.data.filter(
          (hub) => new Date(hub.date) >= currentDate
        );
        setMydata(futureCenters);
        setFilteredData(futureCenters);
      } catch (err) {
        console.error(err);
      } finally {
        const elapsedTime = Date.now() - startTime; // Calculate elapsed time
        const delay = Math.max(0, 1000 - elapsedTime); // Ensure at least 1 second
        setTimeout(() => setIsLoading(false), delay);
      }
    };

    fetchData();
  }, []);

  const handleSearch = () => {
    const results = mydata.filter((hub) =>
      hub.pincode.toString().includes(searchInput)
    );
    setFilteredData(results);
  };

  // Show the loader while loading
  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <Breadcrumps pagetitle={"Find Free Food centers Near you"} />
      <div className="container mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800">
            Find Free Food Near You
          </h1>
          <p className="mt-2 text-gray-600">
            Search for food hubs, pantries, and distribution centers in your
            area.
          </p>
        </div>
        <div className="flex justify-center mt-6">
          <div className="flex w-full max-w-md mx-auto">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full p-2 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-600"
              placeholder="Enter your location or zip code"
            />
            <button
              onClick={handleSearch}
              className="bg-gray-900 text-white px-6 rounded-r-lg hover:bg-gray-800 transition-colors"
            >
              Search
            </button>
          </div>
        </div>
        <div className="mt-10">
          <h3 className="text-2xl font-semibold text-gray-800 ml-8">
            Food Hubs Near You
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-4 p-4">
        {filteredData.length > 0 ? (
          filteredData.map((hub) => {
            const { id, address, name, pincode, direction, time, date } = hub;
            return (
              <FoodPantryInfo
                key={id}
                name={name}
                pincode={pincode}
                address={address}
                hours={time}
                date={date}
                direction={direction}
              />
            );
          })
        ) : (
          <p className="text-center text-gray-600 w-full">No results found</p>
        )}
      </div>
    </>
  );
};

export default FoodHubs;
