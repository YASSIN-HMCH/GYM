import React from "react";
import { Link } from "react-router-dom";
import ".//Chest.css";

function Shoulders(){

    return(
        <>
        <div className="navbar-area bg-black">
              {/* Bootstrap Navbar */}
              <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container">
                  <Link className="navbar-brand" to="/">
                    <img
                       src="/images/logo1.png"
                       alt="Logo"
                       className="img-fluid"
                       style={{ maxWidth: "65px" }}
                    />
                  </Link>
                  <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                  >
                    <span className="navbar-toggler-icon"></span>
                  </button>
                  <div className="collapse navbar-collapse" id="navbarNav">
                     
                    <ul className="navbar-nav mx-auto ">
                      {/* Home Menu */}
                      <li className="nav-item">
                        <Link className="nav-link" to="/">
                          Home
                        </Link>
                      </li>
                      <li className="nav-item dropdown">
                        <Link
                          className="nav-link dropdown-toggle"
                          to="#"
                          id="homeDropdown"
                          role="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          Program
                        </Link>
                        <ul className="dropdown-menu" aria-labelledby="homeDropdown">
                          <li>
                            <Link className="dropdown-item" to="/index-3">
                            Abdominals(Abs)
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/Chest">
                             Chest (Pectorals)
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/Shoulders">
                            Forearm (Hands)
                            </Link>
                          </li>
                          
                          <li>
                            <Link className="dropdown-item" to="/index-3">
                              Calf (legs)
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/index-2">
                            Hamstrings
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/index-3">
                              Back muscle
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/Shoulders">
                              Triceps
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/Shoulders">
                              Biceps
                            </Link>
                          </li>
                          
                          <li>
                            <Link className="dropdown-item" to="/Shoulders">
                              Quadriceps
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/Shoulders">
                            Shoulders
                            </Link>
                          </li>
                          
                        </ul>
                      </li>
        
                      {/* Contact */}
                      <li className="nav-item">
                        <Link className="nav-link" to="/contact">
                          Contact Us
                        </Link>
                      </li>
                    </ul>
        
                    {/* Navbar Right */}
                    <div className="d-flex align-items-center">
                      <Link
                        to="/contact"className="btn btn-primary rounded-pill px-4">Registre
                      </Link>
                    </div>
                  </div>
                </div>
              </nav>
            </div>
    <div className=" container  wrapper">  
    <img src="/images/ARM-move.png" alt="" className="img-thumbnail border border-3  border-info" id="abs" />
    <div className="text-box">
        <h2>ARMS DAY</h2>
        <h4>Exercises for SHOULDERS</h4>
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
export default Shoulders