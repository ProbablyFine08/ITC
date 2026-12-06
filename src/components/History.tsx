import "./History.css";

import streetview from "../assets/Attractions/streetview.jpg";

const historyItems = [
  {
    year: "1996",
    title: "The Beginning",
    description:
      "Megaworld began developing Eastwood City as its first township project, introducing a vision for a modern mixed-use community.",
  },
  {
    year: "1997",
    title: "Official Launch",
    description:
      "Eastwood City was officially launched, bringing together residential, commercial, and lifestyle developments in one connected community.",
  },
  {
    year: "1999",
    title: "A Technology Milestone",
    description:
      "Eastwood City Cyberpark received special economic zone designation from PEZA, helping establish the township as an important IT-BPO destination.",
    image: streetview,
    imageAlt: "Eastwood City Cyberpark",
  },
  {
    year: "TODAY",
    title: "A Thriving Urban Community",
    description:
      "Eastwood City continues to bring together residential communities, offices, shopping destinations, restaurants, and entertainment facilities.",
  },
];

function History() {
  return (
    <section className="history-section">

      <div className="history-timeline">
        {historyItems.map((item, index) => (
          <article className="history-item" key={item.year}>
            <div className="history-marker"></div>

            <div className="history-content">
              <span className="history-year">{item.year}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              {item.image && (
                <img
                  className="history-image"
                  src={item.image}
                  alt={item.imageAlt}
                />
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default History;
