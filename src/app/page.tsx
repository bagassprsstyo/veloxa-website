import styles from "./page.module.css";

function Logo() {
  return (
    <a className={styles.logo} href="#" aria-label="VELOXA Home">
      <span className={styles.logoIcon}>V</span>
      <span>VELOXA</span>
    </a>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 17v3h14v-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MusicVisual() {
  return (
    <div className={styles.visual}>
      <div className={styles.visualGlow} />
      <div className={`${styles.orbit} ${styles.orbitOne}`} />
      <div className={`${styles.orbit} ${styles.orbitTwo}`} />
      <div className={styles.musicCard}>
        <div className={styles.cardTop}>
          <span className={styles.liveDot} />
          <span>YOUR SOUNDSPACE</span>
          <span className={styles.menuDots}>•••</span>
        </div>
        <div className={styles.album}>
          <div className={styles.albumCircle}>
            <div className={styles.albumInner}>
              <div className={styles.albumCore} />
            </div>
          </div>
          <div className={styles.albumShine} />
        </div>
        <div className={styles.trackInfo}>
          <div>
            <span className={styles.trackLabel}>NOW PLAYING</span>
            <h3>Your next favorite</h3>
            <p>A world of sound awaits.</p>
          </div>
          <span className={styles.heart}>♡</span>
        </div>
        <div className={styles.waveform}>
          {Array.from({ length: 34 }).map((_, i) => (
            <span key={i} style={{ height: `${16 + Math.abs(Math.sin(i * 1.7)) * 46}%` }} />
          ))}
        </div>
        <div className={styles.playerLine}><span /></div>
        <div className={styles.playerTimes}><span>1:24</span><span>3:48</span></div>
        <div className={styles.controls}>
          <span>↶</span><span className={styles.play}>▶</span><span>↷</span>
        </div>
      </div>
      <div className={styles.floatChip}><span>✦</span> Made for your moments</div>
      <div className={styles.floatNote}>♪</div>
    </div>
  );
}

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.backgroundGlow} />
      <header className={styles.header}>
        <div className={styles.navWrap}>
          <Logo />
          <nav className={styles.nav}>
            <a href="#about">About</a>
            <a href="#highlights">Highlights</a>
            <a href="#download">Download</a>
          </nav>
          <a className={styles.navButton} href="#download">Get VELOXA <ArrowIcon /></a>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}><span /> INTRODUCING VELOXA</div>
          <h1>Let the music<br />move <span>you.</span></h1>
          <p className={styles.heroText}>
            A fresh space for your music experience. Discover a new way to enjoy every moment with VELOXA.
          </p>
          <div className={styles.heroActions}>
            <a href="#download" className={styles.primaryButton}>Explore VELOXA <ArrowIcon /></a>
            <a href="#about" className={styles.secondaryButton}>Discover more <span>↓</span></a>
          </div>
          <div className={styles.heroMeta}>
            <span className={styles.metaIcon}>✦</span>
            <span>YOUR MUSIC. YOUR MOMENT. YOUR VELOXA.</span>
          </div>
        </div>
        <MusicVisual />
        <div className={styles.heroBottom}>SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <div className={styles.ticker}>
        <div className={styles.tickerTrack}>
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>FEEL THE FREQUENCY <b>✳</b> FIND YOUR FLOW <b>✳</b> THIS IS VELOXA <b>✳</b></span>
          ))}
        </div>
      </div>

      <section className={styles.about} id="about">
        <div className={styles.sectionLabel}><span>01</span> / ABOUT VELOXA</div>
        <div className={styles.aboutGrid}>
          <h2>A little more<br />than just <span>music.</span></h2>
          <div className={styles.aboutCopy}>
            <p>VELOXA is being built for people who want a fresh, simple, and enjoyable music experience.</p>
            <p>Designed with care, shaped around the moments that matter. This is the beginning of something new.</p>
            <a href="#download" className={styles.textLink}>Meet your new soundspace <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className={styles.highlights} id="highlights">
        <div className={styles.sectionLabel}><span>02</span> / THE EXPERIENCE</div>
        <div className={styles.highlightHeading}>
          <h2>Designed around<br /><span>your moments.</span></h2>
          <p>A thoughtful look, a fresh identity, and an experience that feels right at home.</p>
        </div>
        <div className={styles.featureGrid}>
          <article className={styles.featureCard}>
            <div className={styles.featureNumber}>01</div>
            <div className={styles.featureIcon}>✧</div>
            <h3>Fresh identity</h3>
            <p>A distinctive visual direction made to give VELOXA its own character.</p>
            <span className={styles.cardArrow}>↗</span>
          </article>
          <article className={styles.featureCard}>
            <div className={styles.featureNumber}>02</div>
            <div className={styles.featureIcon}>◈</div>
            <h3>Simple by design</h3>
            <p>A clean and approachable experience, with clarity at the heart of every detail.</p>
            <span className={styles.cardArrow}>↗</span>
          </article>
          <article className={styles.featureCard}>
            <div className={styles.featureNumber}>03</div>
            <div className={styles.featureIcon}>⌁</div>
            <h3>Made for moments</h3>
            <p>A new space that celebrates the little moments that make music meaningful.</p>
            <span className={styles.cardArrow}>↗</span>
          </article>
        </div>
      </section>

      <section className={styles.download} id="download">
        <div className={styles.downloadGlow} />
        <div className={styles.sectionLabel}><span>03</span> / GET STARTED</div>
        <div className={styles.downloadContent}>
          <div className={styles.downloadBadge}><span /> COMING SOON</div>
          <h2>Your next chapter<br />starts with <span>VELOXA.</span></h2>
          <p>We're preparing the VELOXA app. The official download will be available here when it's ready.</p>
          <div className={styles.downloadButton}><DownloadIcon /> DOWNLOAD COMING SOON</div>
          <span className={styles.downloadNote}>OFFICIAL VELOXA DOWNLOAD · ANDROID</span>
        </div>
        <div className={styles.downloadOrb}>V</div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <Logo />
          <span>YOUR SOUNDSPACE STARTS HERE.</span>
          <a href="#">BACK TO TOP ↑</a>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 VELOXA. ALL RIGHTS RESERVED.</span>
          <span>MADE WITH INTENTION.</span>
        </div>
      </footer>
    </main>
  );
}
