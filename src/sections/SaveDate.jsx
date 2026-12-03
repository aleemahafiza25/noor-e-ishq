
import { useEffect, useState } from 'react';
import weddingData from '../data/weddingData';
import Reveal from '../components/Reveal';
import '../styles/SaveDate.css';

function SaveDate() {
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

const weddingDate = new Date(
  year,
  month - 1,
  day,
  hours,
  minutes
);
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    const target = new Date(weddingDate);
    const updateCountdown = () => {
      const difference = Math.max(0, target.getTime() - Date.now());
      const totalSeconds = Math.floor(difference / 1000);

      setCountdown({
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor((totalSeconds % 86400) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const dateParts = {
    day: weddingDate.toLocaleDateString('en-US', { weekday: 'long' }),
    number: weddingDate.getDate(),
    month: weddingDate.toLocaleDateString('en-US', { month: 'long' }).toUpperCase(),
    year: weddingDate.getFullYear(),
  };

  const countdownItems = [
    ['Days', countdown?.days],
    ['Hrs', countdown?.hours],
    ['Min', countdown?.minutes],
    ['Sec', countdown?.seconds],
  ];

  return (
    <section className="save-date invitation-section">
      <Reveal delay={0}>
        <div className="save-date-main">
          <p className="save-date-heading">SAVE THE DATE</p>

          <div className="save-date-divider">
            <span></span>
            <span>❖</span>
            <span></span>
          </div>

          <div className="save-date-details">
            <p className="save-date-weekday">{dateParts.day}</p>

            <p className="save-date-number">{dateParts.number}</p>

            <p className="save-date-month">
              {dateParts.month} {dateParts.year}
            </p>

            <p className="save-date-time">
              {weddingData.wedding.ceremony.toUpperCase()} · {weddingData.wedding.time}
            </p>
          </div>
        </div>
      </Reveal>

      {countdown && (
        <Reveal delay={300} className="countdown-reveal">
          <div className="save-date-countdown">
            {countdownItems.map(([label, value]) => (
              <div className="countdown-box" key={label}>
                <div className="countdown-value">
                  {String(value).padStart(2, '0')}
                </div>
                <div className="countdown-label">{label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      )}
    </section>
  );
}

export default SaveDate;
