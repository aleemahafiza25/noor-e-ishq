
import { useState } from 'react';
import weddingData from '../data/weddingData';
import Reveal from '../components/Reveal';
import '../styles/RSVP.css';

function RSVP() {
  const [form, setForm] = useState({
    name: '',
    attendance: 'Yes',
    guests: '1',
    message: '',
  });

  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === 'attendance' && value === 'No'
        ? { guests: '1' }
        : {}),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    try {
      await fetch(weddingData.wedding.rsvpScriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          attendance: form.attendance,
          guests: Number(form.guests),
          message: form.message.trim(),
        }),
      });

setStatus('success');

setForm({
  name: '',
  attendance: 'Yes',
  guests: '1',
  message: '',
});
    } catch (error) {
      console.error('RSVP submission failed:', error);
      setStatus('error');
    }
  };

  return (
    <section className="rsvp-section invitation-section">
      <Reveal>
        <div className="rsvp-content">
          <p className="rsvp-heading">KINDLY RESPOND</p>

          <div className="rsvp-divider">
            <span></span><span>❖</span><span></span>
          </div>

          <p className="rsvp-description">
            Your presence would mean so much to us.
          </p>

          <form className="rsvp-form" onSubmit={handleSubmit}>
            <label htmlFor="rsvp-name">YOUR NAME</label>
            <input
              id="rsvp-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />

            <label htmlFor="rsvp-attendance">
              WILL YOU ATTEND?
            </label>
            <select
              id="rsvp-attendance"
              name="attendance"
              value={form.attendance}
              onChange={handleChange}
            >
              <option value="Yes">Yes, gladly</option>
              <option value="No">Sorry, can't attend</option>
            </select>

<label>NUMBER OF GUESTS</label>

<div className="guest-counter">
  <button
    type="button"
    onClick={() =>
      setForm((prev) => ({
        ...prev,
        guests: String(Math.max(1, Number(prev.guests) - 1)),
      }))
    }
    disabled={form.attendance === 'No' || Number(form.guests) <= 1}
    aria-label="Decrease guest count"
  >
    −
  </button>

  <span>{form.attendance === 'No' ? 0 : form.guests}</span>

  <button
    type="button"
    onClick={() =>
      setForm((prev) => ({
        ...prev,
        guests: String(Number(prev.guests) + 1),
      }))
    }
    disabled={form.attendance === 'No'}
    aria-label="Increase guest count"
  >
    +
  </button>
</div>

            <label htmlFor="rsvp-message">
              MESSAGE (OPTIONAL)
            </label>
            <textarea
              id="rsvp-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Send your wishes..."
              rows="3"
            />

            <button
              type="submit"
              className="rsvp-submit"
              disabled={status === 'sending' || status === 'success'}
            >
              {status === 'sending'
                ? 'SUBMITTING...'
                : 'SUBMIT RSVP'}
            </button>

{status === 'success' && (
  <p className="rsvp-success">
    Thank you! Your RSVP request has been sent.
  </p>
)}

            {status === 'error' && (
              <p className="rsvp-error">
                Please enter your name and try again.
              </p>
            )}
          </form>
        </div>
      </Reveal>
    </section>
  );
}

export default RSVP;
