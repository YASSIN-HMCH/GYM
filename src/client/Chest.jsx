import React from "react";
import { Link } from "react-router-dom";
import ".//Chest.css";
import Navbar from "./Navbar";

function Chest(){
    return(
        <>
        <Navbar />
    <div className=" container  wrapper">  
    <img src="/images/ChestMove.png" alt="" className="img-thumbnail border border-3  border-info" id="abs" />
    <div className="text-box">
        <h2>CHEST DAY</h2>
        <h4>Exercises for UPPER CHEST</h4>
        <ul>
          <li>Incline Barbell Bench Press</li>
          <li>Incline Dumbbell Press</li>
          <li>Cable Crossover Machine</li>
          <li>Incline Push-Up</li>
        </ul>
        <h4>Exercises for MIDDLE CHEST</h4>
        <ul>
          <li>Barbell Bench Press</li>
          <li> Flat  Bench  Dumbbell Press</li>
          <li>ButterFly Chest Workout </li>
          <li>Push-Up</li>
        </ul>
        <h4>Exercises for LOWER CHEST</h4>
        <ul>
          <li>Decline Barbell Bench Press</li>
          <li>Decline Dumbbell Press</li>
          <li>Cable Crossover Machine</li>
          <li>Decline Push-Up</li>
        </ul>

    </div>
    </div>



        </>
    )
}
export default Chest