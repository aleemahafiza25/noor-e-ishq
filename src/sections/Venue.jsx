
import weddingData from '../data/weddingData';
import Reveal from '../components/Reveal';
import '../styles/Venue.css';

function Venue() {
const {
  venue,
  location,
  mapEmbedUrl,
  directionsUrl,
  meal,
} = weddingData.wedding;

  return (
    <section className="venue-section invitation-section">
      <Reveal>
        <div className="venue-details">
          <p className="venue-heading">VENUE</p>
          <div className="venue-divider">
            <span></span><span>❖</span><span></span>
          </div>
          <p className="venue-name">{venue}</p>
          <p className="venue-address">{location}</p>
          <div className="venue-meal">
  <p className="venue-meal-type">{meal.type}</p>
  <p className="venue-meal-time">{meal.time}</p>
</div>
        </div>
      </Reveal>

      <Reveal delay={300} className="venue-map-reveal">
        <div className="venue-map-frame">
          <iframe
            title="Venue map"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="venue-map"
          />
        </div>
      </Reveal>

      <Reveal delay={500}>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="venue-directions"
        >
          GET DIRECTIONS
        </a>
      </Reveal>
    </section>
  );
}

export default Venue;
