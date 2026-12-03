import { useState, useRef } from 'react';
import Reveal from '../components/Reveal';
import '../styles/BlessCouple.css';
import weddingData from '../data/weddingData';

function BlessCouple() {
const [year, month, day] = weddingData.wedding.date
  .split('-')
  .map(Number);

const timeMatch = weddingData.wedding.time.match(
  /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i
);

let hours = Number(timeMatch[1]);
const minutes = Number(timeMatch[2]);
const period = timeMatch[3].toUpperCase();

if (period === 'PM' && hours !== 12) hours += 12;
if (period === 'AM' && hours === 12) hours = 0;

const startDate = new Date(
  year,
  month - 1,
  day,
  hours,
  minutes
);

const endDate = new Date(
  startDate.getTime() +
  weddingData.wedding.durationHours * 60 * 60 * 1000
);

  const formatCalendarDate = (date) =>
    date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const calendarUrl = new URL(
    'https://calendar.google.com/calendar/render'
  );

  calendarUrl.search = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${weddingData.wedding.ceremony} - ${weddingData.groom.name} & ${weddingData.bride.name}`,
    dates: `${formatCalendarDate(startDate)}/${formatCalendarDate(endDate)}`,
    location: `${weddingData.wedding.venue}, ${weddingData.wedding.location}`,
  }).toString();
  const [isBlessed, setIsBlessed] = useState(false);
  const [particles, setParticles] = useState([]);
  const [burstOrigin, setBurstOrigin] = useState({ x: 0, y: 0 });
  const buttonRef = useRef(null);

  const handleBless = () => {
    if (isBlessed) return;

    const rect = buttonRef.current.getBoundingClientRect();

    setBurstOrigin({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });

    setParticles(
Array.from({ length: 70 }, (_, index) => ({
  id: index,
  angle: (360 / 70) * index,
  distance: 120 + Math.random() * 160,
}))
    );

    setIsBlessed(true);
    navigator.vibrate?.(30);
  };

  return (
    <section className="bless-couple invitation-section">
      <Reveal>
        <div className="bless-icon">☪</div>

        <p className="bless-heading">BLESS THE COUPLE</p>

        <div className="bless-divider">
          <span></span>
          <span>❖</span>
          <span></span>
        </div>

<p className="bless-message">
  {weddingData.wedding.blessingMessage}
</p>
<p className="bless-submessage">
  {weddingData.wedding.blessingSubmessage}
</p>
      </Reveal>

      <Reveal delay={300}>
        <button
          ref={buttonRef}
          className="bless-button"
          onClick={handleBless}
        >
          {isBlessed ? '✦ BARAKALLAH ✦' : 'BLESS THE COUPLE'}
        </button>

        <p className={`bless-thank-you ${isBlessed ? 'show' : ''}`}>
          JazakAllahu khayran for your duas
        </p>
      </Reveal>

      <Reveal delay={500}>
  <a
    href={calendarUrl.toString()}
    target="_blank"
    rel="noopener noreferrer"
    className="add-calendar-button"
  >
    ADD TO CALENDAR
  </a>
</Reveal>

      {particles.length > 0 && (
        <div className="bless-particle-layer">
          {particles.map((particle) => (
            <span
              key={particle.id}
              className="bless-particle"
              style={{
                left: `${burstOrigin.x}px`,
                top: `${burstOrigin.y}px`,
                '--angle': `${particle.angle}deg`,
                '--distance': `${particle.distance}px`,
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default BlessCouple;