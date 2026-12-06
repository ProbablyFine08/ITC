import heroImg from "../assets/hero1.png";
import EastwoodLogo from "../assets/Attractions/Eastwood_City_logo.webp";
import "./Home.css";
import History from "../components/History"

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-bg">
          <img src={heroImg} className="heroImg" alt="Eastwood City skyline" />
        </div>

        <div className="hero-overlay"></div>

        {/* Main hero wrapper */}
        <div className="hero-wrapper">
          {/* Heading and description */}
          <div className="hero-primary">
            <div className="hero-content">
              <span className="hero-eyebrow">WELCOME TO EASTWOOD CITY</span>
              <span className="hero-eyebrow">EST. 1997</span>
              <h1>
                A City That
                <br />
                <span>Never Sleeps.</span>
              </h1>
            </div>

            <p>
              Eastwood City is a 35-hectare mixed-use development located in
              Bagumbayan, Quezon City, Philippines. Discover a vibrant
              destination for living, working, shopping, and entertainment.
            </p>
          </div>

          {/* Statistics underneath */}
          <div className="hero-secondary">
            <span>18.7 hectares</span>
            <span>23 residential towers</span>
            <span>500+ restaurants</span>
            <span>30,000+ residents</span>
          </div>
        </div>
      </section>

      <section className="History">
        <div className="history-header">
          <span>The tale of Eastwood City</span>
          <p>
            Discover the story behind this vibrant city and the experiences that make it a unique destination.
          </p>
        </div>
        <History />
      </section>
    </main>
  );
}

export default Home;
