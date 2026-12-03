
import weddingData from '../data/weddingData';
import Reveal from '../components/Reveal';
import '../styles/CoupleIntro.css';

function CoupleIntro() {
  return (
    <section className="couple-intro invitation-section">
      <div className="couple-intro-content">

        <Reveal>
<p className="bismillah" dir="rtl">
  {weddingData.wedding.bismillah}
</p>
        </Reveal>

        <Reveal delay={300}>
<p className="invitation-message">
  {weddingData.wedding.invitationMessage}
</p>
        </Reveal>

        <Reveal delay={600}>
          <div className="couple-names">
            <div className="name-divider">
              <span></span>
              <span>❖</span>
              <span></span>
            </div>

            <h1>{weddingData.groom.name}</h1>

            <p className="with-text">with</p>

            <h2>{weddingData.bride.name}</h2>
          </div>
        </Reveal>


      </div>
    </section>
  );
}

export default CoupleIntro;
