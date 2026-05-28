
import React, { useEffect, useState } from 'react';
import DonationCard from '../Donation/DonationCard';
import axios from 'axios';

const Donations = () => {
  const [data, setData] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    axios
      .get('http://localhost:5000/donate')
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.response ? error.response.data : error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800">Latest Donations</h2>
        <p className="text-gray-600 mt-2">
          Some quick example text to build on the card title and make up the bulk of the card's content.
        </p>
        <a href="#" className="text-500 font-semibold hover:underline">
          View All Donations
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((donation, index) => (
          <DonationCard
            key={index}
            profile_pic={donation.profile_pic}
            donorName={donation.donorName}
            time={donation.time}
            amount={donation.amount}
          />
        ))}
      </div>
    </div>
  );
};

export default Donations;
