import React from 'react'
import {useState, useEffect } from 'react'
import './HeroSection.css'
export default function HeroSection() {
  const[change,setChange]=useState(false);
  useEffect(() => {
  console.log("Home page loaded");
}, [change]);


  return (
    <horo>
      <div className='left border flex'>
      <div className='photo'>
      <img src="1.png" alt="" />
      </div>
      <div className='para'>
      <h1 className='border'>Welcome to Our Website</h1>
      <p  className='border'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Labore et eveniet error quam impedit incidunt nihil dolor pariatur quia nobis nostrum dicta, minima in obcaecati qui reiciendis animi. Cumque, delectus!</p>
       
    <button onClick={()=>setChange(true)}> click me</button>
    <h2>{change}</h2>
    </div>
    </div>
    </horo>
  )
}
