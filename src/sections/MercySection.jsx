import weddingData from '../data/weddingData';
import Reveal from '../components/Reveal';
import '../styles/MercySection.css';

function MercySection() {
  return (
    <section className="mercy-section invitation-section">

      <Reveal delay={0}>
        <p className="mercy-heading">
          A SIGN OF MERCY
        </p>

        <div className="mercy-divider">
          <span></span>
          <span>❖</span>
          <span></span>
        </div>

<p className="mercy-arabic" dir="rtl">
  {weddingData.wedding.quranVerse}
</p>
      </Reveal>

      <Reveal delay={300}>
<p className="mercy-translation">
  {weddingData.wedding.quranTranslation}
</p>
<p className="mercy-reference">
  {weddingData.wedding.quranReference}
</p>
      </Reveal>

    </section>
  );
}

export default MercySection;
