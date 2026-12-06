import eastwoodLogo from "../assets/Attractions/Eastwood_City_logo.webp";
import "./About.css";
import History from "../components/History";

function About() {
  return (
    <>
      <section className="History">
        <div className="history-header">
          <span>The tale of Eastwood City</span>
          <p>
            Discover the story behind this vibrant city and the experiences that
            make it a unique destination.
          </p>
        </div>
        <img src={eastwoodLogo} alt="Eastwood logo" />

        <History />
      </section>
    </>
  );
}

export default About;
