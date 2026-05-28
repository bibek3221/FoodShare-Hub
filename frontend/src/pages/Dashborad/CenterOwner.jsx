
import React, { useState, useRef, useEffect, memo } from 'react';
import { Bell, Trash, Home, PieChart, Plus, Settings, Users, X, Upload, ChevronRight, Menu, CheckCircle } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Label from '../../components/ui/Label';
import axios from 'axios';
import { useNavigate } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Ensure CSS is imported
import {
  showSuccessToast,
  showErrorToast,
  showInfoToast,
  showWarningToast,
} from "../../components/ui/utils/ToastService";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CenterOwner = () => {

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [socialPostTitle, setSocialPostTitle] = useState('');
  const [posts, setPosts] = useState([]);
  const [socialPostPhotos, setSocialPostPhotos] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]); // State for selected files

  const fileInputRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // const [ownerData, setOwnerData] = useState([]);
  const [date, setDate] = useState();
  const [time, setTime] = useState();
  const [PreData, setPreData] = useState([]);
  
  // State for image
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [totalpost, setTotalpost] = useState(null);
  const fileInputRefe = useRef(null);

  // handel from data to update owners data 
  const [formData, setFormData] = useState([]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };


  const [ownerData, setOwnerData] = useState({
    ownerName: "",
    email: "",
    centerName: "",
    address: "",
    mobileNumber: "",
    pincode: "",
    password: "",
    image: "",
  });


  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);

      // Create image preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove uploaded image
  const removeImage = () => {
    setImage(null);
    setPreviewImage(null);
    if (fileInputRefe.current) {
      fileInputRefe.current.value = '';
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Create FormData to handle file upload
    const submitData = new FormData();

    // Append all form fields
    Object.keys(formData).forEach((key) => {
      if (Array.isArray(formData[key])) {
        submitData.append(key, JSON.stringify(formData[key])); // Convert arrays to strings
      } else {
        submitData.append(key, formData[key]);
      }
    });

    // Append image if exists
    if (image) {
      submitData.append('image', image);
    }

    try {
      const token = localStorage.getItem('authToken');

      // Replace with your actual API endpoint
      const response = await axios.patch(`http://localhost:5000/CenterOwnerUpdate/${token}`, submitData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 200) {
        // alert('Profile updated successfully!');
        showSuccessToast("Profile Updated Sucessful")
      } else {
        // alert('Failed to update profile.');/
        showErrorToast("Failed to update profile ")
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('An error occurred while updating the profile.');
    }
  };

  const handelDistribution = async () => {
    try {
      // Ensure `date` is a valid timestamp or Date object
      const currentDate = new Date().getTime(); // Current time in milliseconds

      // Check if the date provided is in the future
      if (new Date(date).getTime() > currentDate) {
        const foodDistributionData = {
          centerID: ownerData.centerID,
          date: date,
          time: time,
          pincode: ownerData.pincode,
          address: ownerData.address,
          name: ownerData.centerName,
          direction: ownerData.direction || ownerData.address
        };

        // Make the POST request
        const response = await axios.post('http://localhost:5000/foodcenters', foodDistributionData);
        alert("New Distribution has been created successfully");
        fetchData(); // Refresh data
      } else {
        alert("The provided date is in the past. Please choose a valid future date.");
      }
    } catch (error) {
      // Error handling: catch all errors in one block
      if (error.response) {
        if (error.response.status === 500) {
          console.error('Internal server error:', error.response.data);
        } else {
          console.error('An error occurred:', error.response.status);
        }
      } else {
        console.error('Network error or server not reachable:', error);
      }

      // Fallback for invalid date or any other error
      showWarningToast("This date is not valid or there was an error. Please try again.")
      // alert("This date is not valid or there was an error. Please try again.");
    }

  }
  // Mock data
  const overviewData = {
    totalDistributions: totalpost,
    // totalDonations: 50000,
    peopleReached: Math.floor(Math.random() * 1000),
  };

  const handelDeleteristro = async (id) => {
    // console.log(id)
    try {
      const response = await axios.delete(`http://localhost:5000/foodcenters/${id}`);
      // alert("Food center delete sucessfully ")
      showSuccessToast("Food center delete sucessfully  ")
      fetchData(); // Refresh data
    }
    catch {
      alert("ID not found !!")
    }

  }

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        console.log("Token is not present in local storage");
        navigate('/login')
        return;
      }

      // Fetch owner data
      const ownerResponse = await axios.get(`http://localhost:5000/centerOwner/${token}`);
      setOwnerData(ownerResponse.data.owner);

      try {
        // Fetch newsfeed data
        const newsfeedResponse = await axios.get(`http://localhost:5000/newsfeed/${token}`);
        setPosts(newsfeedResponse.data);
        console.log(newsfeedResponse.data.message)
        
      } catch (error) {
        
      }

      // Fetch food center data
      const foodCenterResponse = await axios.get(`http://localhost:5000/foodcenters/${token}`);
      const currentDate = new Date().getTime();
      setTotalpost(foodCenterResponse.data.length)

      const filteredData = foodCenterResponse.data.filter((center) => {
        const centerDate = new Date(center.date).getTime();
        return centerDate > currentDate;
      });

      setPreData(filteredData);
    } catch (error) {
      console.error("Error during data fetch:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchData();
    showSuccessToast(`Welcome to your dashboard`)
  }, [])

  const handleLogout = () => {
    console.log("Logout sucessful")
    localStorage.removeItem('authToken')
    navigate('/login')

  }

  const handleFileChange = (event) => {
    const files = event.target.files;
    const newPhotos = Array.from(files).map((file) => URL.createObjectURL(file));
    setSocialPostPhotos([...socialPostPhotos, ...newPhotos]);
    setSelectedFiles([...selectedFiles, ...files]); // Store files in state
  };


  const uploadFiles = async () => {
    const formData = new FormData();

    selectedFiles.forEach((file) => {
      formData.append('picture', file); // Use 'picture' as the key
    });

    // Append additional fields
    formData.append("content", socialPostTitle);
    formData.append("ownerName", ownerData.ownerName);
    formData.append("centerID", ownerData.centerID);
    formData.append("profile_pic", ownerData.image);

    try {
      const response = await axios.post("http://localhost:5000/newsfeed", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });
      console.log("Upload successful:", response.data);
      setSocialPostPhotos([]);
      setSelectedFiles([]);
      setSocialPostTitle('');
      fetchData(); // Refresh data
      showSuccessToast("Post created successfully!");
    } catch (error) {
      console.error("Error uploading files:", error.response ? error.response.data : error.message);
    }
  };

  const removePhoto = (index) => {
    setSocialPostPhotos(socialPostPhotos.filter((_, i) => i !== index));
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index)); // Remove file from selectedFiles
  };


  const handleTabChange = (value) => {
    setActiveTab(value);
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="flex flex-col lg:flex-row min-h-screen bg-gray-100">
        {/* Sidebar */}
        <aside
          className={`bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-md fixed lg:relative z-50 transition-transform transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            } lg:translate-x-0 lg:w-64 w-64`}
        >
          <div className="p-4 flex items-center justify-between">
            <h2 className="text-xl lg:text-2xl font-bold text-white">Food Centre</h2>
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
            {['overview', 'create', 'profile'].map((tab) => (
              <Button
                key={tab}
                variant="ghost"
                className={`w-full justify-start px-4 py-2 mt-2 text-sm ${activeTab === tab ? 'bg-gray-700' : 'hover:bg-gray-700'
                  } transition-colors`}
                onClick={() => handleTabChange(tab)}
              >
                {tab === 'overview' && <Home className="h-5 w-5 mr-2" />}
                {tab === 'create' && <Plus className="h-5 w-5 mr-2" />}
                {tab === 'posts' && <Plus className="h-5 w-5 mr-2" />}
                {tab === 'profile' && <Settings className="h-5 w-5 mr-2" />}
                <span className="capitalize">{tab}</span>
              </Button>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-gray-100">

          {/* Owner Info Section */}
          <div className="bg-white p-4 lg:p-6 rounded-lg shadow-lg mb-8 flex flex-col lg:flex-row items-center justify-between">
            <div className="flex items-center mb-4 lg:mb-0">
              {/* Owner Image */}
              <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-gray-300 mr-4">
                <img src={ownerData.image} alt="Center Owner" className="w-full h-full object-cover rounded-full" />
              </div>
              {/* Owner Info Text */}
              <div>
                <h3 className="text-sm sm:text-lg lg:text-xl font-bold text-gray-800">{ownerData.ownerName}</h3>
                <p className="text-xs sm:text-sm lg:text-sm text-gray-600">Center Owner</p>
                <p className="text-xs sm:text-sm lg:text-sm text-gray-500 mt-1 lg:mt-2">Here to make a difference in the community by distributing free food.</p>
              </div>
            </div>

            {/* Log Out Button */}
            <div className="flex items-center">
              <Dialog.Root>
                <Dialog.Trigger asChild>
                  <Button className="bg-purple-600 text-white hover:bg-purple-700 ">
                    <Plus className="w-4 h-4 mr-2" /> Create Post
                  </Button>
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="bg-black bg-opacity-50 fixed inset-0" />
                  <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-lg p-6 w-11/12 max-w-md">
                    <Dialog.Title className="text-xl lg:text-2xl font-bold mb-4">Create New Post</Dialog.Title>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="title">Title</Label>
                        <Input id="title" value={socialPostTitle} onChange={(e) => setSocialPostTitle(e.target.value)} />
                      </div>
                      <div>
                        <Label htmlFor="images">Images</Label>
                        <div>
                          <input
                            type="file"
                            id="picture"
                            name="picture"
                            multiple
                            onChange={handleFileChange}
                            className="hidden"
                            ref={fileInputRef}
                          />
                          <Button type="button" className="bg-blue-500 hover:bg-blue-700 text-white font-bold border border-blue-700 rounded-full " onClick={() => fileInputRef.current.click()}>
                            Upload Images
                          </Button>
                        </div>
                      </div>
                      {socialPostPhotos.length > 0 && (
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 mt-2">
                          {socialPostPhotos.map((photo, index) => (
                            <div key={index} className="relative">
                              <img src={photo} alt={`Uploaded ${index + 1}`} className="w-full h-24 object-cover rounded" />
                              <Button
                                size="icon"
                                variant="destructive"
                                className="absolute top-0 right-0 h-6 w-6 "
                                onClick={() => removePhoto(index)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="mt-6 flex justify-end">
                      <Button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded-full" onClick={uploadFiles}>Create Post</Button>
                    </div>
                    <Dialog.Close asChild>
                      <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">
                        <X className="h-6 w-6" />
                      </button>
                    </Dialog.Close>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
          </div>

          {/* Tab content */}
          <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
            <Tabs.List className="bg-white p-1 rounded-lg shadow-md flex space-x-1 mb-4">
              <Tabs.Trigger value="overview" className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow lg:flex-grow-0">Overview</Tabs.Trigger>
              <Tabs.Trigger value="create" className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow lg:flex-grow-0">Create Distribution</Tabs.Trigger>
              <Tabs.Trigger value="posts" className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow lg:flex-grow-0">All Posts</Tabs.Trigger>
              {/* <Tabs.Trigger value="donations" className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow lg:flex-grow-0">Donations</Tabs.Trigger> */}
              {/* <Tabs.Trigger value="notifications" className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow lg:flex-grow-0">Notifications</Tabs.Trigger> */}
              <Tabs.Trigger value="profile" className="px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex-grow lg:flex-grow-0">Profile</Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="overview">
              {/* Overview content here */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { title: "Total Distributions", value: overviewData.totalDistributions, icon: <PieChart className="h-4 w-4 text-green-200" />, color: "from-green-500 to-teal-600" },
                  { title: "People Reached", value: overviewData.peopleReached.toLocaleString(), icon: <Users className="h-4 w-4 text-yellow-200" />, color: "from-yellow-500 to-orange-600" }
                ].map((item, index) => (
                  <div key={index} className={`bg-gradient-to-br ${item.color} text-white rounded-lg shadow-md p-4 lg:p-6`}>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-sm font-medium">{item.title}</h3>
                      {item.icon}
                    </div>
                    <div className="text-xl lg:text-2xl font-bold">{item.value}</div>
                    <p className="text-xs mt-2">+{(Math.random() * 20).toFixed(1)}% from last month</p>
                  </div>
                ))}
              </div>
            </Tabs.Content>

            <Tabs.Content value="create" className="transition-all duration-300 ease-in-out">
              <div className="bg-white rounded-lg shadow-md p-4 lg:p-6">
                {/* Create Food Distribution Section */}
                <h2 className="text-xl lg:text-2xl font-bold mb-4 text-gray-800">Create New Food Distribution</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input type="date" id="date" className="w-full" onChange={(e) => setDate(e.target.value)} />
                    </div>
                    <div>
                      <Label htmlFor="time">Time</Label>
                      <Input type="time" id="time" className="w-full" onChange={(e) => setTime(e.target.value)} />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg" onClick={handelDistribution}>
                    Create Distribution
                  </Button>
                </div>
              </div>

              {/* List of Previous Food Distributions */}
              <div className="bg-gray-50 rounded-lg shadow-md mt-6 p-4 lg:p-6">
                <h2 className="text-xl lg:text-2xl font-bold mb-4 text-gray-800">Upcoming Food Distributions</h2>
                <ul className="space-y-4">
                  {PreData && PreData.length > 0 ? (
                    PreData.map((dist) => (
                      <DistributionItem key={dist.id} dist={dist} onDelete={handelDeleteristro} />
                    ))
                  ) : (
                    <p className="font-semibold text-grey-800">No data present</p>
                  )}
                </ul>
              </div>
            </Tabs.Content>

            <Tabs.Content value="profile" className="transition-all duration-300 ease-in-out">
              <div className="bg-white rounded-lg shadow-md p-4 lg:p-6">
                <h2 className="text-xl lg:text-2xl font-bold mb-4 text-gray-800"> Update Your Profile</h2>

                {/* Image Upload Section */}
                <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-4 mb-6">
                  <div className="w-32 h-32 rounded-full bg-gray-300 relative">
                    {previewImage ? (
                      <img
                        src={previewImage}
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-gray-300 flex items-center justify-center text-gray-500">
                        <img
                          src={ownerData.image}
                          alt="profile image"
                          className="w-full h-full rounded-full object-cover"
                        />
                      </div>
                    )}
                    <input
                      type="file"
                      ref={fileInputRefe}
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image"
                    />
                    <div className="absolute bottom-0 right-0 flex space-x-1">
                      <label
                        htmlFor="image"
                        className="bg-blue-500 text-white p-1 rounded-full cursor-pointer"
                      >
                        <Upload size={16} />
                      </label>
                      {previewImage && (
                        <button
                          onClick={removeImage}
                          className="bg-red-500 text-white p-1 rounded-full"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg lg:text-xl font-bold text-gray-800">{ownerData.ownerName}</h3>
                    <p className="text-gray-600">{ownerData.email}</p>
                  </div>
                </div>
                {/* Profile Update Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                  <div>
                    <Label htmlFor="ownerName">Owner Name</Label>
                    <Input
                      id="ownerName"
                      value={ownerData.ownerName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="centerName">Center Name</Label>
                    <Input
                      id="centerName"
                      value={ownerData.centerName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={ownerData.address}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="mobileNumber">Mobile Number</Label>
                    <Input
                      type="tel"
                      id="mobileNumber"
                      value={ownerData.mobileNumber}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input
                      id="pincode"
                      value={ownerData.pincode}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="flex flex-col lg:flex-row justify-between space-y-2 lg:space-y-0 lg:space-x-2">
                    <Button type="submit" className="w-full lg:w-auto">
                      Update Profile
                    </Button>
                  </div>
                </form>
              </div>
            </Tabs.Content>

            <Tabs.Content value="posts" className="transition-all duration-300 ease-in-out">
              <div className="bg-white rounded-lg shadow-md p-4 lg:p-6">
                <h2 className="text-xl lg:text-2xl font-bold mb-4 text-gray-800">All Posts</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {posts.map((post) => (
                    <PostCard key={post._id} post={post} />
                  ))}
                </div>
              </div>
            </Tabs.Content>

            <div className="absolute top-2 right-2 px-1  py-1  transform transition-transform duration-300 ease-in-out hover:scale-105 text-red-600">
              <Button
                className=" text-red bg-white-500 hover:text-color-red m-2 font-bold text-l sm:text-sm lg:text-sm"
                onClick={handleLogout}
              >
                Log Out
              </Button>
            </div>

          </Tabs.Root>
        </main>
      </div>
    </>

  );
};

export default CenterOwner;


const PostCard = ({ post }) => {
  const { picture, content, ownerName, time } = post;

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
  };

  const handleDeletePost = async (postId) => {
    // setPosts(posts.filter(post => post._id !== postId));
    try {
      await axios.delete(`http://localhost:5000/newsfeed/${postId}`);
      showSuccessToast("Post deleted successfully!");
    } catch (error) {
      console.log("Error deleting post", error);
  }
};

  return (
    <div className="bg-gray-200 p-4 rounded-lg shadow-sm">
      {/* Image Carousel */}
      <div className="mb-4">
        <Slider {...settings}>
          {picture.map((imgUrl, index) => (
            <div key={index} className="rounded-lg overflow-hidden">
              <img
                src={imgUrl}
                alt={`Post image ${index + 1}`}
                className="w-full h-48 lg:h-64 object-cover"
              />
            </div>
          ))}
        </Slider>
      </div>
      {/* Post Details */}
      <div className="mb-4">
        <h3 className="text-lg font-bold">{ownerName}</h3>
        <p className="text-sm text-gray-600">{new Date(time).toLocaleString()}</p>
      </div>
      <p className="text-sm text-gray-800 mb-4">{content}</p>
      <div className="flex justify-between items-center">
        <Button variant="ghost" className="text-m bg-red-400 text-white bg-red-200 hover:bg-red-600 py-1 px-3 rounded-lg" onClick={() => handleDeletePost(post._id)}>
          Delete Post
        </Button>
      </div>
    </div>
  );
};

// Memoized Distribution Item
const DistributionItem = memo(({ dist, onDelete }) => {
  // console.log(`Rendering item: ${dist._id}`); // To observe renders
  return (
    <li className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border">
      <div>
        <p className="font-semibold text-gray-800">{dist.address}</p>
        <p className="text-sm text-gray-500">{dist.date} at {dist.time}</p>
      </div>
      <Button
        className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 py-1 px-3 rounded-lg"
        onClick={() => onDelete(dist._id)}
      >
        <Trash className="w-4 h-4 mr-2" />
        Delete
      </Button>
    </li>
  );
});