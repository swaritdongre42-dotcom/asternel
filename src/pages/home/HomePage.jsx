import { Link } from 'react-router-dom';
import site from '../../config/site.json';
import usePageMeta from '../../hooks/usePageMeta.js';
import Icon from '../../components/Icon.jsx';

const SOCIALS = [
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/asternel.corp/' },
  { name: 'Discord', icon: 'discord', url: 'https://discord.gg/9AWuC7ebeH' },
  { name: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/@ASTERNEL-Official' },
  { name: 'GitHub', icon: 'github', url: 'https://github.com/swaritdongre42-dotcom' }
];

export default function HomePage() {
  usePageMeta({ description: site.description, path: '/' });

  return (
    <div className="home-experience">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow hero-kicker">INDEPENDENT TECHNOLOGY COMPANY</p>
          <img src="/asternel-icon-master.png" alt="" className="hero-symbol" />
          <h1 id="hero-title">ASTERNEL</h1>
          <p className="hero-manifesto">BUILDING A GREATER TOMORROW.</p>
          <span className="hero-rule" />
          <p className="hero-description">An independent technology company creating a connected ecosystem of software, games and tools.</p>
          <Link className="hero-link" to="/about">Discover Asternel <Icon name="arrow-right" /></Link>
        </div>
        <a className="scroll-cue" href="#introduction"><span className="scroll-cue__line" /><span>SCROLL TO EXPLORE</span><span className="scroll-cue__arrow">↓</span></a>
        <div className="hero-coordinate hero-coordinate--left">ASTERNEL / EST. IN PROGRESS</div>
        <div className="hero-coordinate hero-coordinate--right">INDEPENDENT BY DESIGN</div>
      </section>

      <section id="introduction" className="intro-section wrap" aria-labelledby="intro-title">
        <div className="section-index"><span>01</span><span>THE INTRODUCTION</span></div>
        <div className="intro-layout">
          <h2 id="intro-title">Technology should open <span>new possibilities.</span></h2>
          <div className="intro-copy">
            <p>Asternel is an independent technology initiative focused on creating meaningful digital experiences and the systems behind them.</p>
            <p>Our direction brings software, interactive entertainment, developer tools and operating-system research together under one identity.</p>
            <Link className="text-link" to="/about">More about Asternel <Icon name="arrow-right" /></Link>
          </div>
        </div>
      </section>

      <section className="vision-section" aria-labelledby="vision-title">
        <div className="wrap vision-inner">
          <div className="section-index"><span>02</span><span>THE DIRECTION</span></div>
          <p className="eyebrow">OUR GOAL</p>
          <h2 id="vision-title">Build. Innovate.<br /><span>Move beyond.</span></h2>
          <p className="vision-copy">To build an independent technology ecosystem where ideas can become useful software, expressive experiences and foundational technology.</p>
          <div className="vision-lines" aria-hidden="true"><span /><span /><span /><span /></div>
        </div>
      </section>

      <section className="principles-section wrap" aria-labelledby="principles-title">
        <div className="section-index"><span>03</span><span>WHAT GUIDES US</span></div>
        <h2 id="principles-title">A long-term point of view.</h2>
        <div className="principles-grid">
          <article><span className="principle-number">01 / CREATE</span><h3>Make with purpose.</h3><p>Build things that solve real problems, invite exploration and have a reason to exist.</p></article>
          <article><span className="principle-number">02 / ENGINEER</span><h3>Think in systems.</h3><p>Approach every detail with care, from the first interaction to the foundations underneath.</p></article>
          <article><span className="principle-number">03 / EVOLVE</span><h3>Keep moving forward.</h3><p>Learn, experiment and improve continuously. Progress matters more than noise.</p></article>
        </div>
      </section>

      <section className="social-section" aria-labelledby="social-title">
        <div className="wrap social-inner">
          <div className="section-index"><span>04</span><span>STAY CONNECTED</span></div>
          <div className="social-heading"><div><p className="eyebrow">THE ASTERNEL NETWORK</p><h2 id="social-title">Follow the journey.</h2></div><p>Updates, announcements and conversations will live across our social channels.</p></div>
          <div className="social-list" aria-label="Asternel social channels">
            {SOCIALS.map((social) => (
              <div className="social-item" key={social.name}>
                {social.url ? (
                  <a className="social-icon-link" href={social.url} target="_blank" rel="noopener noreferrer" aria-label={'Visit Asternel on ' + social.name}>
                    <Icon name={social.icon} />
                  </a>
                ) : (
                  <span className="social-icon-link social-icon-link--inactive" aria-label={social.name}>
                    <Icon name={social.icon} />
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="social-contact">Business and general enquiries: <a href="mailto:asternelcorporation@gmail.com">asternelcorporation@gmail.com</a></p>
        </div>
      </section>

      <section className="home-end wrap" aria-label="Explore Asternel">
        <p className="eyebrow">THE NEXT CHAPTER</p>
        <h2>Explore what<br />we are building.</h2>
        <Link className="end-link" to="/downloads">Enter the downloads hub <Icon name="arrow-right" /></Link>
      </section>
    </div>
  );
}
