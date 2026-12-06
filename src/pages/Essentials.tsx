import nightlife from "../assets/Attractions/nightlife.jpg";
import daytime from "../assets/Attractions/daytime.jpg";
import resto from "../assets/Attractions/resto2.jpg";
import shop from "../assets/Attractions/shopping centers1.jpg";
import accommodation from "../assets/Attractions/accommodation.jpg";

import travel from "../assets/Attractions/travel.webp"
import travel1 from "../assets/Attractions/travel1.jpg"
import travel2 from "../assets/Attractions/travel2.jpg"
import travel3 from "../assets/Attractions/streetview.jpg"

import resto1 from "../assets/Attractions/resto.jpg";
import resto2 from "../assets/Attractions/Dining2.jpg";
import resto3 from "../assets/Attractions/Dining.jpg";

import shop1 from "../assets/Attractions/shopping centers.jpg";
import shop2 from "../assets/Attractions/shopping2.jpg";
import shop3 from "../assets/Attractions/shopping3.jpeg";

import accommodation1 from "../assets/Attractions/accommodation.avif";
import accommodation2 from "../assets/Attractions/accommodation.webp";

import "./Essentials.css";

function Essentials() {
  return (
    <>
      <section className="center">
        <div className="start">
          <div className="Main">
            <h2>Explore the city that never sleeps</h2>
            <a>
              <img src={nightlife} />
            </a>
          </div>
          <div className="Sub">
            <h3>Travel</h3>
            <p>Ways to get to and around Eastwood city</p>
            <a href="#Travel">
              <img src={daytime} />
            </a>
            <h3>Dining</h3>
            <p>Unlimited choices, from breakfast to dinner</p>
            <a href="#Dining">
              <img src={resto} />
            </a>
            <h3>Shopping</h3>
            <p>Whether for a gift of for pleasure, Eastwood has it for you</p>
            <a href="#Shopping">
              <img src={shop} />
            </a>
            <h3>Accomodation</h3>
            <p>The escape and relaxation, fit for royalty</p>
            <a href="#Accomodation">
              <img src={accommodation} />
            </a>
          </div>
        </div>
      </section>
      <section className="Travel" id="Travel">
        <div className="Travel-header">
          <span>01 — GETTING AROUND</span>
          <h2>Find Your Way to Eastwood</h2>
          <p>
            Whether you're commuting, driving, or using a ride-hailing service,
            discover convenient ways to reach Eastwood City and explore its
            surroundings.
          </p>
        </div>

        <div className="Travel-content">
          <div className="travel-card">
            <img src={travel2} alt="Eastwood City streets" />
            <h3>Public Transportation</h3>
            <p>
              Explore public transportation options that can take you to
              Eastwood City, including available jeepney and bus routes.
            </p>
          </div>

          <div className="travel-card">
            <img src={travel1} alt="Eastwood City at night" />
            <h3>Private Vehicles</h3>
            <p>
              Planning to drive? Find your way to Eastwood City and check
              available parking facilities during your visit.
            </p>
          </div>

          <div className="travel-card">
            <img src={travel3} alt="Eastwood City pedestrian area" />
            <h3>Ride-Hailing Services</h3>
            <p>
              Conveniently reach your destination using ride-hailing services
              such as Grab.
            </p>
          </div>

          <div className="travel-card">
            <img src={travel} alt="Eastwood City walkways" />
            <h3>Getting Around on Foot</h3>
            <p>
              Explore Eastwood City's walkways, establishments, and
              pedestrian-friendly areas.
            </p>
          </div>
        </div>

        <a
          className="maps-button"
          href="https://www.google.com/maps/search/?api=1&query=Eastwood+City+Quezon+City"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Directions →
        </a>
      </section>
      <section className="Dining" id="Dining">
        <div className="Dining-header">
          <span>02 — FOOD AND DINING</span>
          <h2>A Taste for Every Occasion</h2>
          <p>
            From casual meals to memorable dining experiences, discover
            restaurants, cafés, and food destinations throughout Eastwood City.
            There's something for every craving and occasion.
          </p>
        </div>

        <div className="Dining-content">
          <div className="dining-card">
            <img src={resto} alt="Restaurant in Eastwood City" />
            <h3>Casual Dining</h3>
            <p>
              Enjoy satisfying meals and relaxing dining experiences with
              friends and family.
            </p>
          </div>

          <div className="dining-card">
            <img src={resto1} alt="Eastwood City café" />
            <h3>Cafés and Coffee Shops</h3>
            <p>
              Find cozy places to enjoy coffee, pastries, and conversations.
            </p>
          </div>

          <div className="dining-card">
            <img src={resto2} alt="International cuisine" />
            <h3>International Cuisine</h3>
            <p>
              Explore different flavors and cuisines from restaurants offering
              diverse food experiences.
            </p>
          </div>

          <div className="dining-card">
            <img src={resto3} alt="Food and desserts" />
            <h3>Desserts and Quick Bites</h3>
            <p>
              Satisfy your cravings with convenient meals, snacks, pastries, and
              sweet treats.
            </p>
          </div>
        </div>

        <a
          className="maps-button"
          href="https://www.google.com/maps/search/?api=1&query=Restaurants+in+Eastwood+City+Quezon+City"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore Dining Locations →
        </a>
      </section>
      <section className="Shopping" id="Shopping">
        <div className="Shopping-header">
          <span>03 — SHOPPING AND LIFESTYLE</span>
          <h2>Shop, Explore, and Discover</h2>
          <p>
            Whether you're searching for everyday essentials, the latest trends,
            or something special, discover the shopping and lifestyle
            destinations that make Eastwood City a great place to explore.
          </p>
        </div>

        <div className="Shopping-content">
          <div className="shopping-card">
            <img src={shop} alt="Eastwood Mall shopping center" />
            <h3>Fashion and Apparel</h3>
            <p>
              Discover clothing, footwear, accessories, and fashion
              establishments for different styles.
            </p>
          </div>

          <div className="shopping-card">
            <img src={shop3} alt="Shopping and retail stores" />
            <h3>Electronics and Gadgets</h3>
            <p>
              Explore stores offering gadgets, electronic products, and
              technology essentials.
            </p>
          </div>

          <div className="shopping-card">
            <img src={shop1} alt="Lifestyle retail stores" />
            <h3>Beauty and Lifestyle</h3>
            <p>
              Find beauty, personal care, and lifestyle establishments for your
              everyday needs.
            </p>
          </div>

          <div className="shopping-card">
            <img src={shop2} alt="Eastwood City retail destinations" />
            <h3>Specialty Stores</h3>
            <p>
              Browse unique finds, gifts, home essentials, and other specialty
              products.
            </p>
          </div>
        </div>

        <a
          className="maps-button"
          href="https://www.google.com/maps/search/?api=1&query=Shopping+in+Eastwood+City+Quezon+City"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore Shopping Locations →
        </a>
      </section>
      <section className="Accomodation" id="Accomodation">
        <div className="Accomodation-header">
          <span>04 — PLACES TO STAY</span>
          <h2>Stay Comfortable, Stay Connected</h2>
          <p>
            Make your visit to Eastwood City more convenient by exploring
            accommodation options in and around the area. Whether you're
            visiting for business, leisure, or an extended stay, find a place
            that suits your needs.
          </p>
        </div>

        <div className="Accomodation-content">
          <div className="accommodation-card">
            <img src={accommodation} alt="Hotel accommodation" />
            <h3>Hotels</h3>
            <p>
              Discover nearby hotels offering comfortable rooms and convenient
              access to Eastwood City.
            </p>
          </div>

          <div className="accommodation-card">
            <img src={accommodation2} alt="Serviced residence" />
            <h3>Serviced Residences</h3>
            <p>
              Explore accommodation options with additional facilities suitable
              for longer stays.
            </p>
          </div>

          <div className="accommodation-card">
            <img src={accommodation1} alt="Short-term accommodation" />
            <h3>Short-Term Stays</h3>
            <p>
              Find flexible accommodation options for short visits, vacations,
              and business trips.
            </p>
          </div>
        </div>

        <a
          className="maps-button"
          href="https://www.google.com/maps/search/?api=1&query=Hotels+near+Eastwood+City+Quezon+City"
          target="_blank"
          rel="noopener noreferrer"
        >
          Find Accommodation →
        </a>
      </section>
    </>
  );
}

export default Essentials;
