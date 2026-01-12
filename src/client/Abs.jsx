import React from "react";
import { Link } from "react-router-dom";
import ".//Chest.css";
import Navbar from "./Navbar";

function Abs(){
    return(
        <>
        <Navbar />
    <div className=" container  wrapper">  
    <img src="/images/absMov.png" alt="" className="img-thumbnail border border-3  border-info" id="abs" />
    <div className="text-box">
        <h2>ABS  DAY</h2>
        <h4>Exercises for UPPER ABS</h4>
        <ul>
          <li>Press Sit Up</li>
          <li>Smith Machine Hip Raise</li>
          <li>Otis Up</li>
          <li>Incline Push-Up ...</li>
        </ul>
        <h4>Exercises for OBLIQUES</h4>
        <ul>
          <li>Bench sit up</li>
          <li> Bent Press</li>
          <li>Dumbbell V-Sit Cross Job </li>
          <li>Barbell Side Bend ...</li>
        </ul>
        <h4>Exercises for LOWER ABS</h4>
        <ul>
          <li>Cable Crunch</li>
          <li>Abs Crunch Machine</li>
          <li>Cable Crossover Machine</li>
          <li>Barbell  Ab Rollout ...</li>
        </ul>

    </div>
    </div>



        </>
    )
}
export default Abs