import React from 'react'
import FranchiseHero from '../Section/Franchise/Hero/Hero'
import WhatIsTBC from '../Section/About/What/What'
import FranchiseWhy from '../Section/Franchise/WhyChoose/Why'
import FranchiseProcess from '../Section/Franchise/Process/Process'
import FranchiseEligibility from '../Section/Franchise/Who/Who'
import TbcFranchiseForm from '../Section/Franchise/Franchise Form/Franchise_form'
import FranchiseCTA from '../Section/Franchise/CTA/Cta'
import FranchiseFAQ from '../Section/Franchise/Franchise FAQ/FFaq'

const Franchise = () => {
  return (
    <div>
        <FranchiseHero/>
        <FranchiseProcess/>
        <FranchiseWhy/>
        <FranchiseEligibility/>
       <FranchiseCTA/>
       <FranchiseFAQ/>

    </div>
  )
}

export default Franchise