import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Title from './Components/Title/Title'
import Programs from './Components/Programs/Programs'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import TESTIMONIALS from './Components/TESTIMONIALS/TESTIMONIALS'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import VideoPlayer from './Components/VideoPlayer/VideoPlayer'
import Courses from './Components/Courses/Courses'  // <-- Import Courses

const App = () => {
  const [playState, setplayState] = useState(false);

  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container mx-auto px-4">
        <Title subTitle='OUR PROGRAM' title='What We Offer' />
        <Programs />

        {/* Courses Section */}
        <Title subTitle='Courses' title='Available Courses' />
        <Courses />

        <About setplayState={setplayState} />
        <Title subTitle='Gallery' title='Campus Photos' />
        <Campus />
        <Title subTitle='TESTIMONIALS' title='What Student Says' />
        <TESTIMONIALS />
        <Title subTitle='Contact Us' title='Get in Touch' />
        <Contact />
        <Footer />
      </div>
      <VideoPlayer playState={playState} setplayState={setplayState} />
    </div>
  )
}

export default App
