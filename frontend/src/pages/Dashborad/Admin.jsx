
import React, { useState, useEffect, memo } from 'react';
import { Home, PieChart, Users, X, Signpost, Menu, HandCoins, Wheat } from 'lucide-react';
import * as Tabs from '@radix-ui/react-tabs';
import Button from '../../components/ui/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AdminImagePanel from '../../components/Dashboard/NewsfeedPosts';
import { ToastContainer, toast } from 'react-toastify';
import { showSuccessToast, showErrorToast } from "../../components/ui/utils/ToastService";  // Import ToastService
import "react-toastify/dist/ReactToastify.css";


const Admin = () => {

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [dritribution, setDritribution] = useState([]);
  const [donations, setDonations] = useState([]);
  const [centerinfo, setCenterinfo] = useState([]);
  const [newsfeed, setNewsfeed] = useState([]);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [popupData, setPopupData] = useState(null);
  const [popupcenter, setPopupcenter] = useState(null);
  const [isPopupVisible, setPopupVisible] = useState(false);
  const [iscenterVisible, setcenterVisible] = useState(false);

  const [totalDonations, setTotalDonation] = useState(0);
  



  const openPopup = (data) => {
    setPopupData(data);
    setPopupVisible(true);
  };

  const closePopup = () => {
    setPopupVisible(false);
  };

  const openPopupcenter = (data) => {
    setPopupcenter(data);
    setcenterVisible(true);
  };

  const centerPopup = () => {
    setcenterVisible(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    showSuccessToast("Logout Sucessful");
    navigate('/login');
  };

  const fetchData = async () => {


    try {
      // Execute all requests concurrently
      const [foodCentersResponse, donationsResponse, centerOwnersResponse, newsfeedResponse] = await Promise.all([
        axios.get('http://localhost:5000/foodcenters'),
        axios.get('http://localhost:5000/donate'),
        axios.get('http://localhost:5000/centerOwners'),
        axios.get('http://localhost:5000/newsfeed'),
      ]);

      // Handle responses
      setDritribution(foodCentersResponse.data);
      setDonations(donationsResponse.data);

      const totalDonations = donationsResponse.data
        .reduce((sum, donation) => sum + donation.amount, 0)
        .toLocaleString();

      // Update the total donations state
      setTotalDonation(totalDonations);

      // console.log('Fetched center owners data:', centerOwnersResponse.data.owners);
      setCenterinfo(centerOwnersResponse.data.owners);

      setNewsfeed(newsfeedResponse.data.posts)

    } catch (error) {
      console.error('Error fetching data:', error);
      showErrorToast("Failed to fetch data. Please try again.");
    }
  };

  const overviewData = {
    totalDistributions: donations.length,
    totalDonations: totalDonations,
    peopleReached: Math.floor(Math.random() * 1000) + 1,
  };

  useEffect(() => {

    showSuccessToast("login Successful");
    // showSuccessToast("Welcome back Admin");

    const token = localStorage.getItem('adminToken');
    if (!token) {
      console.log("Token is not present in local storage");
      navigate('/login')
      return;
    }
    fetchData();
  }, []);

  const handleDeleteCenter = async (centerID) => {
    try {
      console.log(centerID)
      await axios.delete(`http://localhost:5000/centerOwner/${centerID}`)
      // alert("Center Deleted")
      showSuccessToast("Food center deleted successfully!");
      fetchData()
    } catch (error) {
      console.log(error)
    }
  }

  const handleTabChange = (value) => {
    setActiveTab(value);
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const HandleDeleteDristrubution = (id) => {
    try {
      console.log("Deleting distribution with id:", id);
      axios.delete(`http://localhost:5000/foodcenters/${id}`)
      // alert("deleted sucessfully")
      showSuccessToast("Distribution deleted successfully!");
      fetchData()

    } catch (error) {
      console.log(error)
    }
  }

  const formatedDate = (isoDate, showDate = true) => {
    if (!isoDate) return '';

    const date = new Date(isoDate);

    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = date.toLocaleDateString('en-US', options);

    const formattedTime = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    if (showDate) {
      return formattedDate;
    } else {
      return formattedTime;
    }
  };

  return (
<>
<ToastContainer/>
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-100 ">
      {/* Sidebar */}
      <aside
        className={`bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-md fixed lg:relative z-50 transition-transform transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 lg:w-64 w-64`}
      >
        <div className="p-4 flex items-center justify-between">
          <h2 className="text-xl lg:text-2xl font-bold text-white">Food Center</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white lg:hidden"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
        <nav className="mt-6">
          {['overview', 'manage', 'donations', 'AllCenters', 'AllPosts'].map((tab) => (
            <Button
              key={tab}
              variant="ghost"
              className={`w-full justify-start px-4 py-2 mt-2 text-sm ${activeTab === tab ? 'bg-gray-700' : 'hover:bg-gray-700'
                } transition-colors`}
              onClick={() => handleTabChange(tab)}
            >
              {tab === 'overview' && <Home className="h-5 w-5 mr-2" />}
              {tab === 'manage' && <PieChart className="h-5 w-5 mr-2" />}
              {tab === 'donations' && <HandCoins className="h-5 w-5 mr-2" />}
              {tab === 'AllCenters' && <Wheat className="h-5 w-5 mr-2" />}
              {tab === 'AllPosts' && <Signpost className="h-5 w-5 mr-2" />}
              <span className="capitalize">{tab}</span>
            </Button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-gray-100">
        <div className="flex flex-col lg:flex-row justify-between items-center mb-8 bg-white p-4 lg:p-6 rounded-lg shadow-lg">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4 lg:mb-0"> Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="absolute top-4 right-4 px-6 py-3 font-semibold transform transition-transform duration-300 ease-in-out hover:scale-105 text-red-600"
          >
            Logout
          </button>
        </div>

        {/* Tab content */}
        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>

          <Tabs.List className="bg-white p-1 rounded-lg shadow-md flex flex-wrap space-x-1 mb-4">
            <Tabs.Trigger
              value="overview"
              className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow sm:flex-grow-0"
            >
              Overview
            </Tabs.Trigger>
            <Tabs.Trigger
              value="manage"
              className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow sm:flex-grow-0"
            >
              Manage Distributions
            </Tabs.Trigger>
            <Tabs.Trigger
              value="donations"
              className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow sm:flex-grow-0"
            >
              Donations
            </Tabs.Trigger>
            <Tabs.Trigger
              value="AllCenters"
              className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow sm:flex-grow-0"
            >
              All Centers
            </Tabs.Trigger>
            <Tabs.Trigger
              value="AllPosts"
              className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow sm:flex-grow-0"
            >
              All Posts
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="overview">
            {/* Overview content here */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "Total Distributions", value: overviewData.totalDistributions, icon: <PieChart className="h-4 w-4 text-blue-200" />, color: "from-blue-500 to-purple-400" },
                { title: "Total Donations", value: ` ₹ ${overviewData.totalDonations.toLocaleString()}`, icon: <Users className="h-4 w-4 text-green-200" />, color: "from-green-500 to-teal-600" },
                { title: "People Reached", value: overviewData.peopleReached.toLocaleString(), icon: <Users className="h-4 w-4 text-yellow-200" />, color: "from-yellow-500 to-orange-600" }
              ].map((item, index) => (
                <div key={index} className={`bg-gradient-to-br ${item.color} text-white rounded-lg shadow-md p-4 lg:p-6`}>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-medium">{item.title}</h3>
                    {item.icon}
                  </div>
                  <div className="text-xl lg:text-2xl font-bold">{item.value}</div>
                  <p className="text-xs  text-semibold mt-2">+{(Math.random() * 20).toFixed(1)}% from last month</p>
                </div>
              ))}
            </div>
          </Tabs.Content>

          {/* Manage */}
          <Tabs.Content value="manage" className="transition-all duration-300 ease-in-out">
            <div className="bg-white rounded-lg shadow-md overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner's Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {dritribution && dritribution.length > 0 ?
                    (
                      dritribution.map((distribution) => (
                        <DristrubutationRow
                          key={distribution._id}
                          distribution={distribution}
                          HandleDeleteDristrubution={HandleDeleteDristrubution} // Passing the function as prop
                        />
                      ))
                    ) : (
                      <p className='text-grey-800 font-l font-semibold text-right'>No data present </p>
                    )}
                </tbody>
              </table>
            </div>
          </Tabs.Content>

          {/* all doinations*/}
          <Tabs.Content value="donations" className="transition-all duration-300 ease-in-out">
            <div className="bg-white rounded-lg shadow-md overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {donations.map((donation) => (
                    <tr key={donation.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{donation.donorName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">₹{donation.amount.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{formatedDate(donation.time)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Button variant="outline" onClick={() => { openPopup(donation) }} >View Details</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <div className="text-sm text-gray-800">
                  <span className="font-medium">Total Donations:</span>
                  <span className="ml-2 font-bold">
                    ₹{donations.reduce((sum, donation) => sum + donation.amount, 0).toLocaleString()}</span>
                </div>
              </div>
            </div>

            {isPopupVisible && (

              <div className="fixed z-50 inset-0 overflow-y-auto " onClick={closePopup}>
                <div className="flex items-center justify-center min-h-screen px-4 text-center">
                  <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
                  <div className="inline-block align-bottom bg-white rounded-lg p-6 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                    <div className="flex items-start space-x-6">
                      <img
                        src={popupData.profile_pic}
                        alt={popupData.donorName}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="text-xl font-bold">{popupData.donorName}</h3>
                        <div className="mt-4 space-y-3">
                          <p className="text-gray-600">Order ID: {popupData.order_id}</p>
                          <p className="text-green-600 font-medium">Donated: ₹{popupData.amount.toFixed(2)}</p>
                          <p className="text-gray-600">Date: {formatedDate(popupData.time)}</p>
                          <p className="text-gray-600">Time: {formatedDate(popupData.time, false)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Tabs.Content>

          {/* AllCenters Tab*/}
          <Tabs.Content value="AllCenters" className="transition-all duration-300 ease-in-out">
            <div className="bg-white rounded-lg shadow-md overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ownername</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>

                <tbody className="bg-white divide-y divide-gray-200">
                  {centerinfo && centerinfo.length > 0 ? (
                    centerinfo.map((user) => (
                      <AllCenterRow
                        user={user}
                        openPopupcenter={openPopupcenter} />
                    ))
                  ) : (
                    <p className='front-xl text-grey-800'>No Data Found </p>
                  )}
                </tbody>
              </table>
              {iscenterVisible && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto" onClick={centerPopup}>
                  <div className="absolute inset-0 bg-gray-800 bg-opacity-50"></div>
                  <div className="relative bg-white rounded-lg shadow-lg sm:max-w-lg w-full p-6">
                    <div className="flex flex-col items-center space-y-4">
                      <img
                        src={popupcenter.image}
                        alt={popupcenter.ownerName}
                        className="w-24 h-24 rounded-full object-cover border-2 border-gray-300 shadow-sm"
                      />
                      <h3 className="text-2xl font-semibold text-gray-800">{popupcenter.ownerName}</h3>
                      <div className="w-full bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <ul className="space-y-2 text-gray-700">
                          <li>
                            <span className="font-medium">Email:</span> {popupcenter.email}
                          </li>
                          <li>
                            <span className="font-medium">Mobile:</span> {popupcenter.mobileNumber}
                          </li>
                          <li>
                            <span className="font-medium">Center Name:</span> {popupcenter.centerName}
                          </li>
                          <li>
                            <span className="font-medium">Address:</span> {popupcenter.address}
                          </li>
                          <li>
                            <span className="font-medium">Pincode:</span> {popupcenter.pincode}
                          </li>
                          <li>
                            <span className="font-medium">Services:</span> {popupcenter.services.join(', ')}
                          </li>
                          <li>
                            <span className="font-medium">Center ID:</span> {popupcenter.centerID}
                          </li>
                        </ul>
                      </div>
                      <button
                        className="w-full py-2 bg-red-500 text-white font-medium rounded-md hover:bg-red-600 transition-colors"
                        onClick={() => handleDeleteCenter(popupcenter.centerID)}
                      >
                        Delete Center
                      </button>
                    </div>
                  </div>
                </div>

              )}
            </div>
          </Tabs.Content>

          {/* AllPosts Tab */}
          <Tabs.Content value="AllPosts" className="transition-all duration-300 ease-in-out">
            <div className="bg-white rounded-lg shadow-md overflow-x-auto">
              <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4 sm:p-8">
                <h1 className="text-2xl font-bold mb-8 text-gray-800 text-left">All FoodCenters Posts</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {newsfeed && newsfeed.length > 0 ? (
                    newsfeed.map(post => (
                      <AdminImagePanel newsposts={post} />
                    ))
                  ) :
                    (<p>no post present</p>)}
                </div>
              </div>
            </div>
          </Tabs.Content>

        </Tabs.Root>
      </main>
    </div>
</>
  );
};

export default Admin;

const DristrubutationRow = memo(({ distribution, HandleDeleteDristrubution }) => {
  return (
    <tr>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{distribution.name}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{distribution.date}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{distribution.address}</td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${distribution.approved === false ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
          Approved
        </span>
      </td>
      <td className="px-6 py-4 text-sm font-medium">
        <Button
          variant="destructive"
          className="px-2 py-1 text-ms font-semibold text-red-800"
          onClick={() => HandleDeleteDristrubution(distribution._id)} // onClick handler
        >
          Delete
        </Button>
      </td>
    </tr>
  );
});

const AllCenterRow = memo(({ user, openPopupcenter }) => {
  return (
    <tr key={user.id}>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{user.ownerName}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{user.address}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{user.email}</td>
      <div className="mt-2 items-center ">
        <Button variant="outline" className="font-semibold" onClick={() => { openPopupcenter(user) }}>View Details</Button>
      </div>
    </tr>
  );
});

