import weddingData from '../data/weddingData';
import { useRef, useState } from 'react';
import doorPoster from '../assets/door-poster2.png';
import doorVideo from '../assets/door-intro2.mp4';
import '../styles/Opening.css';

function Opening({ onOpen, onStartMusic }) {
  const videoRef = useRef(null);
  const [isOpening, setIsOpening] = useState(false);

const handleOpen = async () => {
  if (isOpening) return;

  setIsOpening(true);

  onStartMusic?.();

  try {
    await videoRef.current?.play();
    } catch (error) {
      console.error('Video playback failed:', error);
      setIsOpening(false);
    }
  };

  const handleVideoEnd = () => {
    if (onOpen) {
      onOpen();
    }
  };

  return (
    <section className="opening">
      <video
        ref={videoRef}
        className="opening-video"
        src={doorVideo}
        poster={doorPoster}
        playsInline
        preload="metadata"
        onEnded={handleVideoEnd}
      />

      <div className="opening-overlay">
        {!isOpening && (
          <div className="opening-content">
<p className="opening-subtitle">
  {weddingData.opening.subtitle}
</p>

            <button
              className="open-button"
              onClick={handleOpen}
            >
<span className="open-button-inner">
  {weddingData.opening.buttonText}
</span>
            </button>

           <p className="opening-footer">
  {weddingData.opening.brandName}
</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Opening;
