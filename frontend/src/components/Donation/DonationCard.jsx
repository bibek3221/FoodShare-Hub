const DonationCard = ({ profile_pic, donorName, amount, time }) => {

  const defaultName = "Anonymous";
  const defaultProfilePic = "https://res.cloudinary.com/dndqpr3wv/image/upload/v1732730907/y4impdu2mlcsxficjnft.png";

  const timeAgoWithMark = (time) => {
    const date = new Date(time);
    const now = new Date();

    const seconds = Math.floor((now - date) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    let mark = false; 

    if (hours < 6) {
      mark = true;
    }

    if (seconds < 60) return { timeAgo: `${seconds} seconds ago`, mark };
    if (minutes < 60) return { timeAgo: `${minutes} minutes ago`, mark };
    if (hours < 24) return { timeAgo: `${hours} hours ago`, mark };
    if (days < 7) return { timeAgo: `${days} days ago`, mark };
    if (days < 30) return { timeAgo: `${Math.floor(days / 7)} weeks ago`, mark };
    if (days < 365) return { timeAgo: `${Math.floor(days / 30)} months ago`, mark };
    return { timeAgo: `${Math.floor(days / 365)} years ago`, mark };
  };

  const { timeAgo, mark } = timeAgoWithMark(time);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 text-center transition-all duration-300 hover:shadow-xl hover:scale-105">
      <div className="relative mb-4">
        <img
          src={profile_pic || defaultProfilePic} 
          alt={donorName || defaultName} 
          className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-white shadow-md"
        />
        {mark && (
          <div className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-1/4 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            New
          </div>
        )}
      </div>
      <h3 className="mt-2 text-xl font-bold text-gray-800">{donorName || defaultName}</h3>
      <p className="text-gray-500 text-sm">{timeAgo}</p>
      <p className="mt-3 text-green-600 font-semibold text-2xl">₹{amount}</p>
      <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:-translate-y-1">
        Thank's {donorName || defaultName}
      </button>
    </div>
  );
};

export default DonationCard;
