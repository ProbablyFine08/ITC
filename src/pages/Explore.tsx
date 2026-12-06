import Art from "../assets/Attractions/art installations 3.jpg";
import walkOfFame from "../assets/Attractions/Eastwood Walk of Fame2.jpg";
import outdoorVenue from "../assets/Attractions/Outdoor Space and Event Venue2.jpg";
import "./Explore.css";

function Explore() {
  return (
    <>
      <section className="highlights">
        <div className="highlight-header">
          <span>The city awaits</span>
          <p>The iconic local spots that define Eastwood City</p>
        </div>

        <div className="highlights-container">
          <div className="highlightImg">
            <a href="https://maps.app.goo.gl/Y84n84AU1RQPDKLL7">
              <img src={Art} alt="Art installation" />
            </a>

            <div className="highlight-description">
              <h3>Modern Heroes Monument</h3>
              <p>
                Modern Heroes Monument is a striking public art installation in
                Eastwood City that honors the modern Filipino workforce.
                Featuring a figure encircled by orbital rings and soaring birds,
                the monument symbolizes innovation, connectivity, ambition, and
                the vital role of everyday professionals in shaping the nation's
                future.
              </p>
            </div>
          </div>

          <div className="highlightImg">
            <a href="https://maps.app.goo.gl/zaaEyWmpauUG6uFTA">
              <img src={walkOfFame} alt="Eastwood Walk of Fame" />
            </a>

            <div className="highlight-description">
              <h3>Eastwood Walk of Fame</h3>
              <p>
                The Eastwood Walk of Fame is a pedestrian-friendly area in
                Eastwood City that features a collection of stars honoring
                notable personalities from the entertainment industry.
              </p>
            </div>
          </div>

          <div className="highlightImg">
            <a href="https://maps.app.goo.gl/n8MF46VXYZKmSjiKA">
              <img src={outdoorVenue} alt="Outdoor Space and Event Venue" />
            </a>

            <div className="highlight-description">
              <h3>Eastwood Mall</h3>
              <p>
                Eastwood mall a lifestyle mall within Eastwood City, the
                mixed-use township developed by Megaworld. The district is known
                for its combination of offices, residences, entertainment
                venues, public art installations, and open spaces.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Explore;
