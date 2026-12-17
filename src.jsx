import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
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
  const gradientId = useId().replace(/:/g, '');

  return <svg className={className} viewBox="0 0 700 700" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={`${gradientId}-gold`} x1="120" y1="110" x2="590" y2="590" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fff2b0" />
        <stop offset=".22" stopColor="#d4af37" />
        <stop offset=".48" stopColor="#fff0a0" />
        <stop offset=".72" stopColor="#a86e12" />
        <stop offset="1" stopColor="#f8d76a" />
      </linearGradient>
      <radialGradient id={`${gradientId}-center`}>
        <stop stopColor="#fff5c3" />
        <stop offset=".42" stopColor="#d4af37" />
        <stop offset="1" stopColor="#8e5710" />
      </radialGradient>
    </defs>
    <g stroke={`url(#${gradientId}-gold)`} strokeWidth="2" strokeLinejoin="round">
      <circle cx="350" cy="350" r="52" strokeWidth="5" />
      <circle cx="350" cy="350" r="73" strokeWidth="2.5" />
      <circle cx="350" cy="350" r="104" />
      <circle cx="350" cy="350" r="126" strokeWidth="3" />
      <circle cx="350" cy="350" r="255" strokeWidth="3" />
      <circle cx="350" cy="350" r="278" />
      <circle cx="350" cy="350" r="296" strokeWidth="4" />
      <circle cx="350" cy="350" r="316" strokeWidth="1.5" />
      {Array.from({ length: 24 }, (_, index) => <g key={index} transform={`rotate(${index * 15} 350 350)`}>
        <path d="M350 36L362 72L350 106L338 72Z" fill={`url(#${gradientId}-gold)`} strokeWidth="2" />
        <path d="M350 108V255M350 278V296M350 126L358 143M350 126L342 143" strokeWidth="1.5" />
        <path d="M350 137L361 151L350 165L339 151Z" fill={`url(#${gradientId}-gold)`} strokeWidth="1.5" />
        <circle cx="350" cy="115" r="3.5" fill="#fff0a0" strokeWidth="1" />
        <path d="M350 256C374 272 374 286 350 296C326 286 326 272 350 256Z" fill={`url(#${gradientId}-gold)`} fillOpacity=".55" />
        <circle cx="350" cy="267" r="2.5" fill="#fff2b0" stroke="none" />
      </g>)}
      {Array.from({ length: 48 }, (_, index) => <circle key={`bead-${index}`} cx="350" cy="287" r="2" fill="#fff0a0" stroke="none" transform={`rotate(${index * 7.5} 350 350)`} />)}
      <path d="M350 298L365 335L402 350L365 365L350 402L335 365L298 350L335 335Z" fill={`url(#${gradientId}-gold)`} strokeWidth="2.5" />
      <circle cx="350" cy="350" r="25" fill={`url(#${gradientId}-center)`} strokeWidth="3" />
      <circle cx="350" cy="350" r="16" stroke="#fff2b0" strokeWidth="1.5" />
      <circle cx="350" cy="350" r="6" fill="#fff4bd" stroke="none" />
    </g>
  </svg>;
}

function PageDecorations({ theme, featured = false }) {
  return <div className={`page-decorations page-decorations-${theme}${featured ? ' page-decorations-featured' : ''}`} aria-hidden="true">
    <div className="page-chakra"><ChakraArtwork className="chakra-art" /></div>
    {Array.from({ length: 6 }, (_, index) => <span className={`page-star page-star-${index + 1}`} key={index}>✦</span>)}
  </div>;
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

  useEffect(() => {
    if (!opened) return;
    const sections = document.querySelectorAll('.site .section');
    sections.forEach(section => section.classList.add('scroll-reveal'));
    if (!('IntersectionObserver' in window)) {
      sections.forEach(section => section.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [opened]);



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
      const melody = ctx.createOscillator(), melodyGain = ctx.createGain();
      melody.type = 'sine'; melody.frequency.value = 523.25; melodyGain.gain.value = 0.0001;
      melody.connect(melodyGain); melodyGain.connect(master); melody.start();
      ctx._royalVoices = voices; ctx._royalMaster = master;
      ctx._royalMelody = { oscillator: melody, gain: melodyGain, step: 0, timer: null };
    }
    const next = !musicOn;
    ctx._royalMaster.gain.cancelScheduledValues(ctx.currentTime);
    ctx._royalMaster.gain.setTargetAtTime(next ? 0.035 : 0.0001, ctx.currentTime, 0.6);
    if (next) {
      const melodyNotes = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392];
      const playNextNote = () => {
        const melody = ctx._royalMelody;
        const now = ctx.currentTime;
        melody.oscillator.frequency.setTargetAtTime(melodyNotes[melody.step], now, 0.04);
        melody.gain.gain.cancelScheduledValues(now);
        melody.gain.gain.setValueAtTime(Math.max(melody.gain.gain.value, 0.0001), now);
        melody.gain.gain.exponentialRampToValueAtTime(0.12, now + 0.08);
        melody.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
        melody.step = (melody.step + 1) % melodyNotes.length;
      };
      playNextNote();
      ctx._royalMelody.timer = setInterval(playNextNote, 520);
    } else {
      clearInterval(ctx._royalMelody.timer);
      ctx._royalMelody.timer = null;
    }
    setMusicOn(next);
  };

  return <>
    {!opened && <div className="gate-screen">
      <div className="gate-photo" />
      <div className="gate-shade" />
      <div className="chakra-scene" aria-hidden="true">
        <div className="chakra-main"><ChakraArtwork className="chakra-art" /></div>
        <div className="chakra-small"><ChakraArtwork className="chakra-art" /></div>
        <span className="chakra-glow" />
        {Array.from({ length: 8 }, (_, index) => <span className={`gold-particle particle-${index + 1}`} key={index} />)}
        {Array.from({ length: 5 }, (_, index) => <span className={`gold-star star-${index + 1}`} key={index}>✦</span>)}
      </div>
      <div className="gate-topline">A ROYAL WEDDING INVITATION</div>
      <div className="gate-copy"><span className="om">ॐ श्री गणेशाय नमः</span><h1><span className="animated-couple-name">Yuvrajsinh</span><i>Weds</i><span className="animated-couple-name">Pallavi</span></h1><p>You are cordially invited, <b className="animated-guest-name bracketed-text">{guestName}</b></p><div className="gate-rule">✦ ❧ ✦</div>
        <button className="open-gate" onClick={() => { setOpened(true); if (!musicOn) void toggleMusic(); }}> <span>OPEN INVITATION</span><b>✧</b></button>
      </div>
      <div className="gate-foot">SISODIYA FAMILY · 01 — 04 MARCH 2027</div>
    </div>}

    <main className={`site ${opened ? 'site-visible' : ''}`}>
      <header className="topbar"><a className="brand" href="#home">Y <i>✦</i> P</a><span>THE WEDDING CELEBRATION</span><button className="music-toggle" onClick={toggleMusic} aria-label="Toggle invitation music">{musicOn ? '♫ MUSIC ON' : '♫ MUSIC OFF'}</button></header>
      <section className="cover section" id="home">
        <PageDecorations theme="red" featured />
        <p className="sanskrit">ॐ श्री गणेशाय नमः</p><p className="eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</p>
        <p className="intro">Two hearts, one beautiful journey</p><h2><span className="animated-couple-name">Yuvrajsinh</span><em>Weds</em><span className="animated-couple-name">Pallavi</span></h2>
        <div className="flourish">❧ ✦ ❧</div><p className="family-name">SISODIYA FAMILY</p>
        <p className="invite-text">We invite you to the wedding celebration of</p>
        <p className="quote">“Two souls, one destiny, and a lifetime of love written together.”</p>
        <div className="date-ribbon decorative-frame"><small>WEDDING CELEBRATIONS</small><strong>01 — 04 MARCH 2027</strong><small>YOUR PRESENCE WILL MAKE OUR JOY COMPLETE</small></div>
        <div className="guest-name-frame decorative-frame"><small>WITH LOVE, A SPECIAL INVITATION FOR</small><strong className="animated-guest-name bracketed-text">{guestName}</strong></div>
        <a className="down-link" href="#welcome">DISCOVER THE CELEBRATION ↓</a>
      </section>

      <section className="welcome section" id="welcome"><PageDecorations theme="light" /><p className="eyebrow">A HEARTFELT WELCOME</p><h2>Dear <span className="animated-guest-name bracketed-text">{guestName}</span>,</h2><div className="welcome-ornament">❧</div>
        <p className="welcome-quote">May love bring two hearts together,<br/>may blessings light their path forever,<br/>and may your presence make this day brighter.</p>
        <h3><span className="animated-couple-name">Yuvrajsinh</span> <i>&</i> <span className="animated-couple-name">Pallavi</span></h3><p className="welcome-small">A new chapter begins, surrounded by the people we cherish.</p>
      </section>

      <section className="couple section" id="couple"><PageDecorations theme="red" /><p className="eyebrow">MADE FOR EACH OTHER</p><h2>The Bride <i>&</i> Groom</h2>
        <div className="animated-couple" role="img" aria-label="Animated illustration of a bride and groom">
          <svg viewBox="0 0 320 230" aria-hidden="true">
            <path className="couple-arch" d="M37 209V111a123 123 0 0 1 246 0v98" />
            <path className="couple-arch-inner" d="M52 209V113a108 108 0 0 1 216 0v96" />
            <path className="couple-ground" d="M62 205h196" />
            <g className="couple-sway">
              <g className="groom-illustration">
                <path d="M101 103c0-19 12-32 29-32s29 13 29 32v13h-58z" fill="#351018" />
                <circle cx="130" cy="99" r="20" fill="#d99c77" />
                <path d="M111 94c2-17 11-25 23-25 12 0 21 9 23 24-9-3-15-9-18-15-7 8-16 13-28 16" fill="#351018" />
                <path d="M99 201c3-42 12-67 31-67s29 25 32 67z" fill="#781f32" />
                <path d="M127 136l9 0 12 65h-29z" fill="#e1bd70" />
                <path d="M130 138v43" stroke="#f4e1b5" strokeWidth="2" />
                <path d="M107 154l-13 33M155 154l18 27" stroke="#d99c77" strokeWidth="9" strokeLinecap="round" />
                <circle cx="173" cy="182" r="5" fill="#d99c77" />
              </g>
              <g className="bride-illustration">
                <path d="M176 101c0-20 13-34 31-34s31 14 31 34v19h-62z" fill="#39101b" />
                <circle cx="207" cy="98" r="19" fill="#e5b28a" />
                <path d="M188 94c1-18 10-28 22-28 13 0 22 11 22 27-9-4-16-11-19-17-5 9-14 15-25 18" fill="#39101b" />
                <path d="M183 115c-15 17-22 49-23 86h94c-2-37-9-69-27-86-8 9-15 13-22 13s-14-4-22-13" fill="#a93549" />
                <path d="M177 131c8 7 19 11 30 11 12 0 23-4 32-11" fill="none" stroke="#e1bd70" strokeWidth="4" />
                <path d="M207 130v71M171 177l-9 13M233 177l10 12" stroke="#e1bd70" strokeWidth="2" opacity=".8" />
                <path d="M183 77c-5 12-8 27-7 40-9 22-12 45-12 69-9-34-8-72 3-99 4-10 9-17 16-22" fill="#f1dfbd" opacity=".45" />
                <circle cx="194" cy="113" r="3" fill="#e1bd70" />
                <circle cx="219" cy="113" r="3" fill="#e1bd70" />
              </g>
            </g>
            <path className="couple-heart" d="M159 93c-8-8-20 4 0 17 20-13 8-25 0-17z" fill="#e4bd70" />
            <g className="couple-sparkles" fill="#f2d990">
              <path d="M78 83l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
              <path d="M249 65l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
              <circle cx="91" cy="133" r="2" /><circle cx="235" cy="145" r="2" />
            </g>
          </svg>
        </div>
        <div className="person-card groom decorative-frame"><div className="portrait portrait-groom decorative-frame"><img src="/groom-photo.webp" alt="Yuvrajsinh Damor" /><small>THE GROOM</small></div><h3><span className="animated-couple-name">Yuvrajsinh Damor</span></h3><p><b>Mother</b> · Revaben Keshbhai Damor</p><p><b>Father</b> · Keshabhai Nathabhai Damor</p></div>
        <div className="weds-divider"><span>WEDS</span><b>∞</b></div>
        <div className="person-card bride decorative-frame"><div className="portrait portrait-bride decorative-frame"><img src="/bride-photo.webp" alt="Pallavi" /><small>THE BRIDE</small></div><h3><span className="animated-couple-name">Pallavi</span></h3><p><b>Mother</b> · Geetaben Kanubhai Pagi</p><p><b>Father</b> · Kanubhai Pagi</p></div>
        <p className="couple-quote">“A promise of forever, made beautiful by love and family.”</p>
      </section>

      <section className="schedule section" id="events"><PageDecorations theme="light" /><p className="eyebrow">CELEBRATE WITH US</p><h2 className="festivities-title">Wedding Festivities</h2><p className="section-sub">Four days filled with traditions, laughter and love.</p>
        <div className="event-grid">{events.map((event, i) => <article className="event-card decorative-frame" key={event.name} style={{'--delay': `${i * 90}ms`}}><div className="event-icon">{event.icon}</div><div className="event-day">CELEBRATION 0{i+1}</div><h3>{event.name}</h3><p>{event.date}</p><strong>{event.time}</strong><small>{event.note}</small></article>)}</div>
        <div className="ceremony-time decorative-frame"><span>THE WEDDING CEREMONY</span><strong>3:00 PM</strong><i>✦</i><span>WED-LOCK MOMENT</span><strong>3:30 PM</strong><small>04 MARCH 2027</small></div>
      </section>

      <section className="venue-section section" id="venue"><PageDecorations theme="red" /><p className="eyebrow">THE CELEBRATION AWAITS</p><h2>Find Your Way to Us</h2><div className="countdown-card decorative-frame"><span>COUNTING DOWN TO OUR WEDDING</span><strong>{days}</strong><small>DAYS TO GO</small></div>
        <div className="venue-card decorative-frame"><div className="venue-icon">⌖</div><p className="eyebrow">WEDDING VENUE</p><h3>Kumkum Party Plot</h3><p>O/P Bank of Maharashtra<br/>Near Palate Chokdi</p>
          <div className="map-wrap decorative-frame"><iframe title="Wedding venue map" src="https://maps.google.com/maps?q=Kumkum%20Party%20Plot%2C%20Near%20Palate%20Chokdi&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
          <a className="map-button" href={mapUrl} target="_blank" rel="noreferrer">OPEN LOCATION IN GOOGLE MAPS ↗</a>
        </div>
      </section>

      <section className="contact section" id="contact"><PageDecorations theme="light" /><p className="eyebrow">WE ARE HERE TO HELP</p><h2>With Love, Always</h2><p className="contact-couple"><span className="animated-couple-name">Yuvrajsinh</span> <i>&</i> <span className="animated-couple-name">Pallavi</span></p>
        <div className="contact-grid"><article className="decorative-frame"><h3>Yuvrajbhai Damor</h3><p>For any assistance</p><strong>1234567890</strong><div><a href="tel:1234567890">☎ CALL</a><a href="https://wa.me/1234567890" target="_blank" rel="noreferrer">◉ WHATSAPP</a></div></article><article className="decorative-frame"><h3>Bharatbhai Katara</h3><p>For any assistance</p><strong>9876543210</strong><div><a href="tel:9876543210">☎ CALL</a><a href="https://wa.me/9876543210" target="_blank" rel="noreferrer">◉ WHATSAPP</a></div></article></div>
        <div className="blessings decorative-frame"><span>WARM REGARDS & BLESSINGS</span><h3>Sisodiya Family</h3><p>Revaben Keshbhai Damor<br/>& Keshabhai Nathabhai Damor</p><div>❧ ✦ ❧</div><small>YOUR PRESENCE IS OUR GREATEST GIFT</small></div>
      </section>
      <footer>MADE WITH LOVE <b>♥</b> YUVRAJSINH & PALLAVI · 2027</footer>
    </main>

    {isInviter && <aside className="inviter-panel"><div className="panel-heading"><span>PRIVATE INVITER TOOL</span><b>✦</b></div><label htmlFor="guest-name">CREATE PERSONALIZED GUEST LINK</label><input id="guest-name" value={guest === 'Dear Guest' ? '' : guest} onChange={e => setGuest(e.target.value || 'Dear Guest')} placeholder="Enter guest name" />
      <button onClick={copyInvite}>{copied ? '✓ LINK COPIED' : 'COPY PERSONALIZED INVITE LINK ↗'}</button><small>Only visible in inviter mode. Guest invitations show the guest name but never show this tool or the raw URL.</small>
    </aside>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
