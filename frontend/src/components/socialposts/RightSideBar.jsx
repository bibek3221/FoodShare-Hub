
import React, { useEffect, useState } from 'react';
import Input from '../ui/Input';
import RightSideCard from './RightSideCard';
import axios from 'axios';
// import Button from './Button';

const RightSidebar = () => {
  const [Data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/centerOwners');
        // console.log("API Response:", response.data);

        if (response.data && Array.isArray(response.data.owners)) {
          const verifiedOwner = [];

          for (const owner of response.data.owners) {
            if (owner.isVerified === true) {
              verifiedOwner.push(owner);
            }
          }

          // console.log("Filtered Verified Owners:", verifiedOwner);
          setData(verifiedOwner);
        } else {
          console.error("Unexpected API response format");
        }
      }
      catch (error) {
        console.log(error)
      }
    }
    fetchData();
  }, [])


  return (
    <div className="hidden lg:block w-96 p-4 mr-3 mt-10">
      <div className="mb-6">
        <Input type="search" placeholder="Search" className="w-full border-gray-700 border-2 rounded" />
      </div>
      <div className="rounded-lg p-6 bg-white border-2">
        <h2 className="text-2xl font-bold mb-4">Ours Food Centers</h2>
        {/* <RightSideCard name ="Bibek Pal" profileImg = "https://picsum.photos/700/500?random=2" /> */}
        {Data.length > 0 ? (
          Data.map((owner, index) => (
            <RightSideCard
              key={index}
              name={owner.ownerName}
              profileImg={owner.image}
            />
          ))
        ) : (
          <p className="text-gray-500">No food centers found</p>
        )}
      </div>
    </div>
  )
};

export default RightSidebar;
