import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import ".//Home.css"

function Home() {
  const cardData = [
    { id: 1, title: "Hamstrings", 
      description:"Train with deadlifts, leg curls, and lunges to strengthen and tone the hamstrings.",
      img: "/images/hamstrick.jpg" },

    { id: 2, title: "Shoulders",
      description:"Incorporate overhead presses, lateral raises, and front raises for shoulder growth and stability.",
       img: "/images/shoulders.jpg" ,link:"/Shoulders" },

    { id: 3, title: "Quadriceps",
      description:" Perform squats, leg presses, and lunges to build strength and size in the quads.",
       img: "/images/legs.jpg",link:"/Shoulders"  },

    { id: 4, title: "Forearm", 
      description:"Train with wrist curls and reverse curls to build grip strength and forearm definition.",
      img: "/images/hands.jpg" ,link:"/Shoulders"  },

    { id: 5, title: "Triceps",
      description:"Train with tricep dips, pushdowns, and close-grip bench presses for a strong tricep definition.",
       img: "/images/threcipes.jpg",link:"/Shoulders"  },

    { id: 6, title: "Abdominals", 
      description:"Incorporate exercises like crunches, leg raises, and planks to sculpt the core. build your body .",
      img: "/images/abdominos.jpg" },

    { id: 7, title: "Chest",
       img: "/images/chest.jpg",
       description:" Focus on bench presses, push-ups, and chest flys to target the pectoral muscles,shape your body .",
       link:"/Chest"
   },
    { id: 8, title: "Back", 
      description:" Pull-ups, rows, and lat pull-downs are key to developing the back muscles. for strong-back",
      img: "/images/back.jpg" ,link:"/Shoulders" },

    { id: 9, title: "Biceps",
      description:"Focus on curls (dumbbell, barbell, or cable) to build bicep size and definition. shape your body.", 
      img: "/images/bicepes.jpg" , link:"/Shoulders"  },

    { id: 10, title: "Calf", 
      description:" Train with calf raises, seated calf raises, and donkey calf raises to build strength and definition in the lower legs.",
      img: "/images/moly.jpg" },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 4;

  // Calculate indices for slicing
  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCards = cardData.slice(indexOfFirstCard, indexOfLastCard);

  const totalPages = Math.ceil(cardData.length / cardsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };
  
  const handleScroll = (e, targetId) => {
    e.preventDefault(); // Prevent default link behavior
    const element = document.getElementById(targetId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};

  return (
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

              {/* About */}
              <li className="nav-item">
                <Link className="nav-link"  onClick={(e) => handleScroll(e, "Why")}>
                  About Us
                </Link>
              </li>

              {/* Pages Menu */}
              <li className="nav-item">
                <Link className="nav-link"  onClick={(e) => handleScroll(e, "pricing")}>
                  Pricing
                </Link>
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
              <button className="btn btn-outline-secondary me-3">
                <i className="bx bx-search">Search</i>
              </button>
              <Link
                to="/contact"className="btn btn-primary rounded-pill px-4">Registre
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
    <div class=" bg-black">
    <img src="/images/bagr4.png" class="rounded" alt="Cinque Terre" width="100%"/>
    {/* cards */}
    <div className="container my-3">
   
      <div className="d-flex flex-wrap justify-content-center">

        {currentCards.map((card) => (
          <div className="card m-3 bg-dark text-white card-item border border-1 border-info" key={card.id}>
            <div className="card-body">
              <h4 className="card-title">
                <img
                  className="rounded-circle"
                  src={card.img}
                  alt="Card image"
                  width="50px"
                />{" "}
                {card.title}
              </h4>
              <p className="card-text">{card.description}</p>
              <a href={card.link} className="btn btn-primary">
                See Profile
              </a>
            </div>
            
          </div>
          
        ))}
        
      </div>

      {/* Pagination Buttons */}
      <div className="d-flex justify-content-center p-4  ">
        <button
          className="btn btn-secondary "
          onClick={handlePrevious}
          disabled={currentPage === 1}
        >
          <i className="bi bi-arrow-left-circle"></i> Previous
        </button>
        <button
          className="btn btn-secondary  mx-4"
          onClick={handleNext}
          disabled={currentPage === totalPages}
        >
           Next <i className="bi bi-arrow-right-circle"></i>
        </button>
      </div>
      <div class="content-container" id="Why">
           <div class="content-row">
           <div class="content-image border border-2 border-danger rounded">
           <img src="/images/TricepsGym.jpg" alt="Chest" />
          </div>
      <div class="content-text">
      <h3>Why Choose Us ?</h3>
      <p>
        Our diverse membership base creates a friendly and supportive atmosphere.
        where you can make  friends and stay motivated .
      </p>
      <p>
        Unlock your  potentiel  with our expert Personal Trainers.
      </p>
      <p>
        Elevate your fitness with practice sessions .
      </p>
      <p>
        We Provide Supportive management,for your fitness success.
      </p>
    </div>
    </div>
    </div>

    <div className=" p-5 " id="pricing">
    <h1 className=" d-flex justify-content-center align-items-center p-4  text-white he1"  >OUR <span>Plans</span></h1>
    <div className="d-flex flex-wrap justify-content-around  "> 
    <div className="card  bg-dark text-white card-item border border-2 border-danger " >
    <div className="card-body " >
      <h4 className="card-title text-warning">
       BASIC
      </h4>
      <h3 className="card-title text-info price">
       $100/Month
      </h3>
      <p className="card-text para">
        . Smart Workout Plan 
      </p>
      <p className="card-text para">
        . At Home Workouts
      </p>
      <a href="#" className="btn btn-primary">
       Join Now
      </a>
    </div>
  </div>
  <div className="card  bg-dark text-white card-item border border-2 border-danger " >
    <div className="card-body " >
      <h4 className="card-title text-warning">
       PRO
      </h4>
      <h3 className="card-title text-info price">
       $150/Month
      </h3>
      <p className="card-text para">
        . Pro GYMS
      </p>
      <p className="card-text para">
        . Smart Workout plan
      </p>
      <p className="card-text para">
        . At Home Workouts
      </p>
      <a href="#" className="btn btn-primary">
       Join Now
      </a>
    </div>
  </div>
  <div className="card  bg-dark text-white card-item border border-2 border-danger" >
    <div className="card-body " >
      <h4 className="card-title text-warning">
       PREMIUM
      </h4>
      <h3 className="card-title text-info price">
       $250/Month
      </h3>
      <p className="card-text para">
        . ELITE Gyms & Classes
      </p>
      <p className="card-text para">
        . Pro GYMS
      </p>
      <p className="card-text para">
        . Smart Workout Plan 
      </p>
      <p className="card-text para">
        . At Home Workouts
      </p>
      <a href="#" className="btn btn-primary">
       Join Now
      </a>
    </div>
  </div>

</div>
</div>
    
    </div>
    </div>
    
    </>
  );
}

export default Home;