import React, { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "../components/socialposts/PostCard";
import RightSidebar from "../components/socialposts/RightSideBar";
import Loader from "../components/Loader/Loader"; // Import your loader component

export default function SocialPost() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true); // Loader state

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchPosts = async () => {
      const startTime = Date.now(); // Track the start time

      try {
        const response = await axios.get("http://localhost:5000/newsfeed");
        setPosts(response.data.posts);
      } catch (error) {
        console.log("Error fetching posts:", error);
      } finally {
        const elapsedTime = Date.now() - startTime; // Calculate elapsed time
        const delay = Math.max(0, 1000 - elapsedTime); // Ensure a minimum of 1-second loader
        setTimeout(() => setLoading(false), delay);
      }
    };

    fetchPosts();
  }, []);

  // Show loader while data is being fetched
  if (loading) {
    return <Loader />;
  }

  return (
    <div className="flex flex-col lg:flex-row mt-16 h-screen text-black">
      <div className="flex-1 border-x border-gray-800 overflow-y-auto mx-4 lg:mx-10">
        <header className="p-4 border-b border-gray-800 sticky top-0 bg-white z-10 mt-10">
          <h1 className="text-xl font-bold">For you</h1>
        </header>
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
      <RightSidebar />
    </div>
  );
}
