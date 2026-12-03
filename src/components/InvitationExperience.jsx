import { useRef, useState } from 'react';
import song from '../assets/song.mp3';
import BackgroundShimmer from './BackgroundShimmer';
import Opening from './Opening';
import CoupleIntro from '../sections/CoupleIntro';
import MercySection from '../sections/MercySection';
import '../styles/InvitationExperience.css';
import CoupleDetails from '../sections/CoupleDetails';
import SaveDate from '../sections/SaveDate';
import Venue from '../sections/Venue';
import BlessCouple from '../sections/BlessCouple';
import RSVP from '../sections/RSVP';

function InvitationExperience() {
  const [isOpened, setIsOpened] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const scrollAreaRef = useRef(null);

const sections = [
  CoupleIntro,
  MercySection,
  CoupleDetails,
  SaveDate,
  Venue,
  RSVP,
  BlessCouple,
];

const audioRef = useRef(null);
const [isMusicPlaying, setIsMusicPlaying] = useState(false);

const handleStartMusic = async () => {
  try {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
      await audioRef.current.play();
      setIsMusicPlaying(true);
    }
  } catch (error) {
    console.error('Music playback failed:', error);
  }
};

const toggleMusic = async () => {
  if (!audioRef.current) return;

  if (audioRef.current.paused) {
    try {
      await audioRef.current.play();
      setIsMusicPlaying(true);
    } catch (error) {
      console.error('Music playback failed:', error);
    }
  } else {
    audioRef.current.pause();
    setIsMusicPlaying(false);
  }
};

  const handleScroll = () => {
    const area = scrollAreaRef.current;
    if (!area) return;

    const index = Math.round(
      area.scrollTop / area.clientHeight
    );

    setActiveSection(
      Math.min(index, sections.length - 1)
    );
  };

  const goToSection = (index) => {
    const area = scrollAreaRef.current;
    const section = area?.querySelectorAll('.invitation-section')[index];

    section?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <main className="invitation-experience">
<audio
  ref={audioRef}
  src={song}
  loop
  preload="auto"
/>
      <div className="invitation-background"></div>
      <BackgroundShimmer active={isOpened} />

      <div
        ref={scrollAreaRef}
        onScroll={handleScroll}
        className={`invitation-scroll-area ${
          isOpened ? 'invitation-visible' : ''
        }`}
      >
        {isOpened && (
<>
  <CoupleIntro />
  <MercySection />
  <CoupleDetails />
  <SaveDate />
  <Venue />
  <RSVP />
  <BlessCouple />
</>
        )}
      </div>

<div className={`scroll-down-indicator ${
  isOpened && activeSection < sections.length - 1
    ? 'scroll-down-visible'
    : ''
}`}>
  <p>SCROLL DOWN</p>
  <span>⌄</span>
</div>

      {/* Section indicators */}
      <div className={`section-indicators ${
        isOpened ? 'indicators-visible' : ''
      }`}>
        {sections.map((Section, index) => (
          <button
            key={index}
            className={`section-indicator ${
              activeSection === index ? 'active' : ''
            }`}
            onClick={() => goToSection(index)}
            aria-label={`Go to section ${index + 1}`}
          />
        ))}
      </div>

      <div
        className={`opening-layer ${
          isOpened ? 'opening-hidden' : ''
        }`}
      >
        <Opening
  onOpen={() => setIsOpened(true)}
  onStartMusic={handleStartMusic}
/>
      </div>

{isOpened && (
  <button
    className={`music-toggle ${isMusicPlaying ? 'playing' : ''}`}
    onClick={toggleMusic}
    aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
  >
    {isMusicPlaying ? '♫' : '♪'}
  </button>
)}

    </main>
  );
}

export default InvitationExperience;
