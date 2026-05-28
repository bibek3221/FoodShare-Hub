
import React, { useEffect } from 'react'
import ImpactSection from '../components/Home/ImpactSection'
import Counting from '../components/Home/Counting';
import Founder from '../components/Home/Founder';
import News from '../components/Home/News';


const Home_2 = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Enables smooth scrolling
    });
  }, []);
  return (
    <>
    <Counting/>
    <ImpactSection/>
    <Founder/>
    <News/>
    </>
  )
}

export default Home_2
