import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const params = new URLSearchParams(window.location.search);
const isInviter = params.get('admin') === '1';
const cleanName = (value) => (value || '').trim();
const initialGuest = cleanName(params.get('to')) || 'Dear Guest';
const WEDDING_DATE = new Date('2027-03-04T15:00:00+05:30');
const mapUrl = 'https://maps.app.goo.gl/m1VnFmGThy7cjSeu5';
const venue = 'Kumkum Party Plot, O/P Bank of Maharashtra, Near Palate Chokdi';
const events = [
  { name: 'Haldi', date: '01 March 2027', time: '11:00 AM', icon: '✺', note: 'A splash of turmeric, joy and blessings' },
  { name: 'Raas Garba', date: '03 March 2027', time: '8:00 PM', icon: '✧', note: 'An evening of music, dance and celebration' },
  { name: 'Varghodo', date: '04 March 2027', time: '6:00 PM', icon: '♛', note: 'Join the joyful wedding procession' },
  { name: 'Grah Shanti', date: '04 March 2027', time: '9:00 PM', icon: 'ॐ', note: 'A sacred ceremony for auspicious beginnings' },
];

function ChakraArtwork({ className }) {
  return <svg className={className} viewBox="0 0 700 700" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.5">
      <circle cx="350" cy="350" r="52" />
      <circle cx="350" cy="350" r="73" />
      <circle cx="350" cy="350" r="104" />
      <circle cx="350" cy="350" r="126" />
      <circle cx="350" cy="350" r="255" />
      <circle cx="350" cy="350" r="278" />
      <circle cx="350" cy="350" r="296" />
      {Array.from({ length: 24 }, (_, index) => <g key={index} transform={`rotate(${index * 15} 350 350)`}>
        <path d="M350 73V124M350 126V255M350 278V296" />
        <path d="M350 137L361 151L350 165L339 151Z" />
        <circle cx="350" cy="115" r="3" fill="currentColor" />
        <path d="M350 256C374 272 374 286 350 296C326 286 326 272 350 256Z" />
      </g>)}
      <path d="M350 298L365 335L402 350L365 365L350 402L335 365L298 350L335 335Z" />
      <circle cx="350" cy="350" r="18" />
      <circle cx="350" cy="350" r="5" fill="currentColor" />
    </g>
  </svg>;
}

function App() {
  const [guest, setGuest] = useState(initialGuest);
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [days, setDays] = useState(0);
  const audioRef = useRef(null);
  const guestName = cleanName(guest) || 'Dear Guest';

  useEffect(() => {
    const update = () => setDays(Math.max(0, Math.ceil((WEDDING_DATE.getTime() - Date.now()) / 86400000)));
    update(); const timer = setInterval(update, 60000); return () => clearInterval(timer);
  }, []);



  const personalizedUrl = useMemo(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete('admin');
    if (guestName !== 'Dear Guest') url.searchParams.set('to', guestName); else url.searchParams.delete('to');
    return url.toString();
  }, [guestName]);

  const copyInvite = async () => {
    try { await navigator.clipboard.writeText(personalizedUrl); setCopied(true); setTimeout(() => setCopied(false), 2200); }
    catch { window.prompt('Copy personalized invitation link', personalizedUrl); }
  };

  // Original soft ambient welcome music synthesized locally in the browser.
  const toggleMusic = async () => {
    const ctx = audioRef.current || new (window.AudioContext || window.webkitAudioContext)();
    audioRef.current = ctx;
    await ctx.resume();
    if (!ctx._royalVoices) {
      const master = ctx.createGain(); master.gain.value = 0.0001; master.connect(ctx.destination);
      const voices = [261.63, 329.63, 392, 523.25].map((frequency, index) => {
        const osc = ctx.createOscillator(), voiceGain = ctx.createGain();
        osc.type = index === 3 ? 'triangle' : 'sine'; osc.frequency.value = frequency;
        voiceGain.gain.value = index === 3 ? 0.12 : 0.22;
        osc.connect(voiceGain); voiceGain.connect(master); osc.start(); return osc;
      });
      ctx._royalVoices = voices; ctx._royalMaster = master;
    }
    const next = !musicOn;
    ctx._royalMaster.gain.cancelScheduledValues(ctx.currentTime);
    ctx._royalMaster.gain.setTargetAtTime(next ? 0.035 : 0.0001, ctx.currentTime, 0.6);
    setMusicOn(next);
  };

  return <>
    {!opened && <div className="gate-screen">
      <div className="gate-photo" />
      <div className="gate-shade" />
      <div className="gate-topline">A ROYAL WEDDING INVITATION</div>
      <div className="gate-copy"><span className="om">ॐ श्री गणेशाय नमः</span><h1><span>Yuvrajsinh</span><i>Weds</i><span>Pallavi</span></h1><p>You are cordially invited, <b>{guestName}</b></p><div className="gate-rule">✦ ❧ ✦</div>
        <button className="open-gate" onClick={() => { setOpened(true); }}> <span>OPEN INVITATION</span><b>✧</b></button>
      </div>
      <div className="gate-foot">SISODIYA FAMILY · 01 — 04 MARCH 2027</div>
    </div>}

    <main className={`site ${opened ? 'site-visible' : ''}`}>
      <header className="topbar"><a className="brand" href="#home">Y <i>✦</i> P</a><span>THE WEDDING CELEBRATION</span><button className="music-toggle" onClick={toggleMusic} aria-label="Toggle invitation music">{musicOn ? '♫ MUSIC ON' : '♫ MUSIC OFF'}</button></header>
      <section className="cover section" id="home">
        <div className="chakra-scene" aria-hidden="true">
          <div className="chakra-main"><ChakraArtwork className="chakra-art" /></div>
          <div className="chakra-small"><ChakraArtwork className="chakra-art" /></div>
          <span className="chakra-glow" />
          {Array.from({ length: 8 }, (_, index) => <span className={`gold-particle particle-${index + 1}`} key={index} />)}
          {Array.from({ length: 5 }, (_, index) => <span className={`gold-star star-${index + 1}`} key={index}>✦</span>)}
        </div>
        <p className="sanskrit">ॐ श्री गणेशाय नमः</p><p className="eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</p>
        <p className="intro">Two hearts, one beautiful journey</p><h2><span>Yuvrajsinh</span><em>Weds</em><span>Pallavi</span></h2>
        <div className="flourish">❧ ✦ ❧</div><p className="family-name">SISODIYA FAMILY</p>
        <p className="invite-text">We invite you to the wedding celebration of</p>
        <p className="quote">“Two souls, one destiny, and a lifetime of love written together.”</p>
        <div className="date-ribbon"><small>WEDDING CELEBRATIONS</small><strong>01 — 04 MARCH 2027</strong><small>YOUR PRESENCE WILL MAKE OUR JOY COMPLETE</small></div>
        <div className="guest-name-frame"><small>WITH LOVE, A SPECIAL INVITATION FOR</small><strong>{guestName}</strong></div>
        <a className="down-link" href="#welcome">DISCOVER THE CELEBRATION ↓</a>
      </section>

      <section className="welcome section" id="welcome"><p className="eyebrow">A HEARTFELT WELCOME</p><h2>Dear {guestName},</h2><div className="welcome-ornament">❧</div>
        <p className="welcome-quote">May love bring two hearts together,<br/>may blessings light their path forever,<br/>and may your presence make this day brighter.</p>
        <h3>Yuvrajsinh <i>&</i> Pallavi</h3><p className="welcome-small">A new chapter begins, surrounded by the people we cherish.</p>
      </section>

      <section className="couple section" id="couple"><p className="eyebrow">MADE FOR EACH OTHER</p><h2>The Bride <i>&</i> Groom</h2><img className="animated-couple" src="/couple-animation.gif" alt="Animated wedding couple illustration" />
        <div className="person-card groom"><div className="portrait portrait-groom"><img src="/groom-photo.webp" alt="Yuvrajsinh Damor" /><small>THE GROOM</small></div><h3>Yuvrajsinh Damor</h3><p><b>Mother</b> · Revaben Keshbhai Damor</p><p><b>Father</b> · Keshabhai Nathabhai Damor</p></div>
        <div className="weds-divider"><span>WEDS</span><b>∞</b></div>
        <div className="person-card bride"><div className="portrait portrait-bride"><img src="/bride-photo.webp" alt="Pallavi" /><small>THE BRIDE</small></div><h3>Pallavi</h3><p><b>Mother</b> · Geetaben Kanubhai Pagi</p><p><b>Father</b> · Kanubhai Pagi</p></div>
        <p className="couple-quote">“A promise of forever, made beautiful by love and family.”</p>
      </section>

      <section className="schedule section" id="events"><p className="eyebrow">CELEBRATE WITH US</p><h2>Wedding Festivities</h2><p className="section-sub">Four days filled with traditions, laughter and love.</p>
        <div className="event-grid">{events.map((event, i) => <article className="event-card" key={event.name} style={{'--delay': `${i * 90}ms`}}><div className="event-icon">{event.icon}</div><div className="event-day">CELEBRATION 0{i+1}</div><h3>{event.name}</h3><p>{event.date}</p><strong>{event.time}</strong><small>{event.note}</small></article>)}</div>
        <div className="ceremony-time"><span>THE WEDDING CEREMONY</span><strong>3:00 PM</strong><i>✦</i><span>WED-LOCK MOMENT</span><strong>3:30 PM</strong><small>04 MARCH 2027</small></div>
      </section>

      <section className="venue-section section" id="venue"><p className="eyebrow">THE CELEBRATION AWAITS</p><h2>Find Your Way to Us</h2><div className="countdown-card"><span>COUNTING DOWN TO OUR WEDDING</span><strong>{days}</strong><small>DAYS TO GO</small></div>
        <div className="venue-card"><div className="venue-icon">⌖</div><p className="eyebrow">WEDDING VENUE</p><h3>Kumkum Party Plot</h3><p>O/P Bank of Maharashtra<br/>Near Palate Chokdi</p>
          <div className="map-wrap"><iframe title="Wedding venue map" src="https://maps.google.com/maps?q=Kumkum%20Party%20Plot%2C%20Near%20Palate%20Chokdi&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
          <a className="map-button" href={mapUrl} target="_blank" rel="noreferrer">OPEN LOCATION IN GOOGLE MAPS ↗</a>
        </div>
      </section>

      <section className="contact section" id="contact"><p className="eyebrow">WE ARE HERE TO HELP</p><h2>With Love, Always</h2><p className="contact-couple">Yuvrajsinh <i>&</i> Pallavi</p>
        <div className="contact-grid"><article><h3>Yuvrajbhai Damor</h3><p>For any assistance</p><strong>1234567890</strong><div><a href="tel:1234567890">☎ CALL</a><a href="https://wa.me/1234567890" target="_blank" rel="noreferrer">◉ WHATSAPP</a></div></article><article><h3>Bharatbhai Katara</h3><p>For any assistance</p><strong>9876543210</strong><div><a href="tel:9876543210">☎ CALL</a><a href="https://wa.me/9876543210" target="_blank" rel="noreferrer">◉ WHATSAPP</a></div></article></div>
        <div className="blessings"><span>WARM REGARDS & BLESSINGS</span><h3>Sisodiya Family</h3><p>Revaben Keshbhai Damor<br/>& Keshabhai Nathabhai Damor</p><div>❧ ✦ ❧</div><small>YOUR PRESENCE IS OUR GREATEST GIFT</small></div>
      </section>
      <footer>MADE WITH LOVE <b>♥</b> YUVRAJSINH & PALLAVI · 2027</footer>
    </main>

    {isInviter && <aside className="inviter-panel"><div className="panel-heading"><span>PRIVATE INVITER TOOL</span><b>✦</b></div><label htmlFor="guest-name">CREATE PERSONALIZED GUEST LINK</label><input id="guest-name" value={guest === 'Dear Guest' ? '' : guest} onChange={e => setGuest(e.target.value || 'Dear Guest')} placeholder="Enter guest name" />
      <button onClick={copyInvite}>{copied ? '✓ LINK COPIED' : 'COPY PERSONALIZED INVITE LINK ↗'}</button><small>Only visible in inviter mode. Guest invitations show the guest name but never show this tool or the raw URL.</small>
    </aside>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
