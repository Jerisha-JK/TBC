import React from 'react'
import WhatIsTBC from '../Section/About/What/What'
import ClientSection from '../Section/About/Clients/Client'
import MissionSection from '../Section/About/Mission/Mission'
import CoreSection from '../Section/About/Core Values/Core'
import KnowSection from '../Section/About/What u know/Know'
import JoinForm from '../Section/Home/Join_Form/JoinForm'
import FAQ from '../Section/Home/FAQ/FAQ'

const About = () => {
  return (
    <div>
        <WhatIsTBC/>
        <ClientSection/>
        <MissionSection/>
        <CoreSection/>
        <KnowSection/>
        <JoinForm/>
        <FAQ/>
    </div>
  )
}

export default About