import React, { useEffect, useState } from "react";
import DonationBanner from "../components/Donation/DonateBanner";
import Donatecard from "../components/Donation/DonationCard_controller";
import { Lightbulb, Camera, Users } from "lucide-react";
import Loader from "../components/Loader/Loader";

function Donate() {
  const [isLoading, setIsLoading] = useState(true); // Loader state

  useEffect(() => {
    // Ensure loader displays for at least 1 second
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    // Scroll to the top of the page when the component mounts or becomes visible
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Enables smooth scrolling
    });

    return () => clearTimeout(timer); // Cleanup timeout on component unmount
  }, []);

  // Show the loader while loading
  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      {/* <Breadcrumps /> */}
      <div className="min-h-screen">
        <DonationBanner />
      </div>

      <div className="container mx-auto p-4 bg-gray-100 min-h-screen">
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 rounded-lg flex-1 shadow-lg text-white">
            <h2 className="text-2xl font-bold mb-2 text-white">Served Over</h2>
            <p className="text-6xl font-bold mb-4 tracking-tight text-white">
              1,321,901
            </p>
            <p className="text-xl mb-6 text-white">
              Children in 150 Countries
            </p>
            <button className="bg-white text-purple-600 px-6 py-3 rounded-full shadow-md hover:bg-gray-100 transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">
              VIEW OUR PROGRAM
            </button>
          </div>
          <div className="flex-1 bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-4xl font-bold mb-6 text-gray-800">Who Are We?</h1>
            <p className="mb-4 text-gray-600 leading-relaxed">
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts. Separated
              they live in Bookmarksgrove right at the coast of the Semantics, a
              large language ocean.
            </p>
            <p className="mb-6 text-gray-600 leading-relaxed">
              A small river named Duden flows by their place and supplies it with
              the necessary regelialia.
            </p>
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full shadow-md hover:from-blue-600 hover:to-purple-700 transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">
              LEARN MORE
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Lightbulb, title: "Our Mission" },
            { icon: Camera, title: "Make Donations" },
            { icon: Users, title: "We Need Volunteers" },
          ].map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out"
            >
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-full mb-6">
                <item.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">
                {item.title}
              </h3>
              <p className="mb-6 text-gray-600">
                A small river named Duden flows by their place and supplies it
                with the necessary regelialia.
              </p>
              <a
                href="#"
                className="text-blue-500 hover:text-purple-600 font-medium transition duration-300 ease-in-out"
              >
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>

      <Donatecard />
    </>
  );
}

export default Donate;