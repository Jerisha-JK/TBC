import React from 'react'
import Intro from '../Section/Home/Intro/Intro'
import Bus_growth from '../Section/Home/Business_Growth/Bus_growth'
import Networking from '../Section/Home/Network/Network'
import FAQ from '../Section/Home/FAQ/FAQ'
import Footer from '../Components/Footer/Footer'
import Newsletter from '../Section/Home/Newsletter/Newsletter'
import JoinForm from '../Section/Home/Join_Form/JoinForm'
import MapSection from '../Section/Home/Map/Map'

const Home = () => {
  return (
    <div>
      <Intro/>
      <Networking/>
      <Bus_growth/>
      {/* <Newsletter/> */}
      <MapSection/>
      <JoinForm/>
      <FAQ/>
      
    </div>
  )
}

export default Home