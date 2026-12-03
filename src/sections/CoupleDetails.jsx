
import weddingData from '../data/weddingData';
import Reveal from '../components/Reveal';
import '../styles/CoupleDetails.css';

function CoupleDetails() {
  return (
    <section className="couple-details invitation-section">

      <Reveal delay={0}>
        <p className="couple-details-heading">
          THE COUPLE
        </p>

        <div className="couple-details-divider">
          <span></span>
          <span>❖</span>
          <span></span>
        </div>
      </Reveal>

      <Reveal delay={200} className="couple-card-reveal">
        <div className="couple-card">
          <p className="couple-role">THE GROOM</p>

          <h3>{weddingData.groom.name}</h3>

<p className="couple-parent">
  {weddingData.groom.relation} {weddingData.groom.father}
</p>
        </div>
      </Reveal>

      <Reveal delay={400}>
        <p className="couple-ampersand">&amp;</p>
      </Reveal>

      <Reveal delay={600} className="couple-card-reveal">
        <div className="couple-card">
          <p className="couple-role">THE BRIDE</p>

          <h3>{weddingData.bride.name}</h3>

<p className="couple-parent">
  {weddingData.bride.relation} {weddingData.bride.father}
</p>
        </div>
      </Reveal>

    </section>
  );
}

export default CoupleDetails;
