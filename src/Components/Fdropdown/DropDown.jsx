import React, { useState } from "react";
import './Dropdown.css'
const Dropdown = () => {
  const [showMOdul,setshowMOdul] = useState(false);
 return (
   <div className="relative inline-block text-left">
     {/* Dropdown Button */}
     <button
       onClick={() => setshowMOdul(!showMOdul)}
       className="inline-flex justify-center w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
     >
       Options
       <svg
         className="w-5 h-5 ml-2 -mr-1"
         xmlns="http://www.w3.org/2000/svg"
         fill="none"
         viewBox="0 0 20 20"
         stroke="currentColor"
       >
         <path
           strokeLinecap="round"
           strokeLinejoin="round"
           strokeWidth="2"
           d="M7 7l3-3m0 0l3 3m-3-3v12"
         />
       </svg>
     </button>
     {/* Dropdown Menu */}
     {showMOdul &&(
      <div className="border fixed">
        <ul className="modul ">
          <li>
            <button className="icon-close" onClick={()=>{setshowMOdul(false)}} ></button>
          </li>
          <li>
            <a href="">Web design </a>
          </li>
          <li>
            <a href="">web developpment</a>
          </li>
          <li>
            <a href="">seo developpment</a>
          </li>
          
        </ul>
      </div>
      )}
   </div>
 );
};
export default Dropdown;