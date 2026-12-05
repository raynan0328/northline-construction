
import './styles/main.css';
import './styles/responsive.css';
import './styles/animations.css';
import './styles/inquiry.css';

import { initSmoothScroll } from './scripts/smooth-scroll.js';
import { initAnimations } from './scripts/animations.js';
import { initProjectInquiry } from './scripts/project-inquiry.js';

document.querySelector('#app').innerHTML = `
  <!-- HEADER -->
  <header class="site-header">
    <a href="#home" class="brand" aria-label="Northline Construction home">
      <span class="brand-name"><span>N</span>ORTHLINE</span>
      <span class="brand-subtitle">CONSTRUCTION</span>
    </a>

    <button
      class="menu-toggle"
      aria-label="Open navigation menu"
      aria-expanded="false"
      aria-controls="site-navigation"
    >
      <span></span>
      <span></span>
    </button>
  </header>

  <!-- FULLSCREEN NAVIGATION -->
  <div class="menu-overlay" id="site-navigation" aria-hidden="true">
    <div class="menu-overlay-top">
      <span>NORTHLINE / NAVIGATION</span>
      <span>CONSTRUCTION & DESIGN</span>
    </div>

    <nav class="menu-links">
      <a href="#home"><span>01</span> Home</a>
      <a href="#about"><span>02</span> About</a>
      <a href="#projects"><span>03</span> Projects</a>
      <a href="#services"><span>04</span> Services</a>
      <a href="#project-inquiry"><span>05</span> Start a Project</a>
      <a href="#contact"><span>06</span> Contact</a>
    </nav>

    <div class="menu-overlay-bottom">
      <span>BUILT FOR WHAT'S NEXT.</span>
      <span>NORTHLINE CONSTRUCTION</span>
    </div>
  </div>

  <!-- MAIN CONTENT -->
  <main>
    <!-- HERO SECTION -->
    <section class="hero" id="home">

      <div class="hero-image image-reveal">
        <img
          src="/images/hero-architecture.png"
          alt="Modern concrete architecture with timber details and natural surroundings"
        />
      </div>

      <div class="hero-content">

        <p class="hero-eyebrow reveal-text">
          <span class="reveal-inner">DESIGN / BUILD / DELIVER</span>
        </p>

        <h1 class="hero-title">
          <span class="reveal-text">
            <span class="reveal-inner">Built for</span>
          </span>

          <span class="reveal-text">
            <span class="reveal-inner">
              what’s <span class="accent">next.</span>
            </span>
          </span>
        </h1>

        <p class="hero-description reveal-text">
          <span class="reveal-inner">
            Thoughtful construction for<br />
            modern living and lasting value.
          </span>
        </p>

        <div class="hero-accent"></div>

      </div>
    </section>

    <!-- ABOUT SECTION -->
    <section class="about-section" id="about">

      <div class="about-label">
        <span class="about-number">02</span>
        <span class="about-eyebrow">ABOUT NORTHLINE</span>
      </div>

      <div class="about-heading">
        <h2>
          <span class="reveal-text">
            <span class="reveal-inner">More than</span>
          </span>
          <span class="reveal-text">
            <span class="reveal-inner">building.</span>
          </span>
          <span class="reveal-text">
            <span class="reveal-inner">Creating</span>
          </span>
          <span class="reveal-text">
            <span class="reveal-inner">lasting <span class="accent">value.</span></span>
          </span>
        </h2>
      </div>

      <div class="about-image image-reveal">
        <img
          src="/images/about-image.png"
          alt="Contemporary architecture showcasing concrete, timber and natural materials"
          loading="lazy"
        />
      </div>

      <div class="about-content">
        <p class="about-lead reveal-text">
          <span class="reveal-inner">
            Thoughtful design. Considered construction.
            Spaces made to stand the test of time.
          </span>
        </p>

        <p class="about-description reveal-text">
          <span class="reveal-inner">
            Northline Construction believes every project
            deserves a thoughtful approach, attention to
            detail, and a commitment to lasting quality.
          </span>
        </p>

        <a href="#projects" class="about-link">
          <span>DISCOVER NORTHLINE</span>
          <span class="about-link-arrow">↗︎</span>
        </a>
      </div>

    </section>

    <!-- FEATURED PROJECTS -->
    <section class="projects-section" id="projects">

      <div class="projects-header">
        <div class="projects-label">
          <span class="projects-number">03</span>
          <span>SELECTED WORK</span>
        </div>

        <h2 class="projects-heading">
          Spaces built<br />
          to <span class="accent">inspire.</span>
        </h2>

        <p class="projects-intro">
          A closer look at thoughtful design,
          considered details, and quality construction.
        </p>
      </div>

      <div class="projects-list">

        <!-- PROJECT 01 -->
        <article class="project-item project-large">
          <div class="project-image image-reveal">
            <img
              src="/images/ridge-house.png"
              alt="Contemporary modern residential architecture"
              loading="lazy"
            />
            <span class="project-index">01 / 03</span>
          </div>

          <div class="project-info">
  <div>
    <span class="project-category">RESIDENTIAL</span>
    <h3>The Ridge House</h3>
  </div>
  <span class="project-location">ANTIPOLO, PHILIPPINES</span>
  <span class="project-arrow">↗︎</span>
</div>
        </article>

        <!-- PROJECT 02 -->
        <article class="project-item project-small">
          <div class="project-image image-reveal">
            <img
              src="/images/form-studio.png"
              alt="Modern architectural exterior"
              loading="lazy"
            />
            <span class="project-index">02 / 03</span>
          </div>

         <div class="project-info">
  <div>
    <span class="project-category">COMMERCIAL</span>
    <h3>The Form Studio</h3>
  </div>
  <span class="project-location">MAKATI, PHILIPPINES</span>
  <span class="project-arrow">↗︎</span>
</div>
        </article>

        <!-- PROJECT 03 -->
        <article class="project-item project-large">
          <div class="project-image image-reveal">
            <img
              src="/images/solace-residence.png"
              alt="Contemporary residential building design"
              loading="lazy"
            />
            <span class="project-index">03 / 03</span>
          </div>

          <div class="project-info">
  <div>
    <span class="project-category">DESIGN & BUILD</span>
    <h3>Solace Residence</h3>
  </div>
  <span class="project-location">TAGAYTAY, PHILIPPINES</span>
  <span class="project-arrow">↗︎</span>
</div>
        </article>

      </div>

      <div class="projects-footer">
        <span>QUALITY IN EVERY DETAIL.</span>
        <span>03 SELECTED PROJECTS</span>
      </div>

    </section>

    <!-- SERVICES SECTION -->
    <section class="services-section" id="services">

      <div class="services-top">
        <div class="services-label">
          <span class="services-number">04</span>
          <span>WHAT WE DO</span>
        </div>

        <p class="services-intro">
          From the first idea to the final detail,
          we bring thoughtful spaces to life.
        </p>
      </div>

      <div class="services-heading-wrap">
        <h2 class="services-heading">
          Built around<br />
          your <span class="accent">vision.</span>
        </h2>
      </div>

      <div class="services-list">

        <a href="#contact" class="service-item">
          <span class="service-number">01</span>
          <span class="service-name">Residential Construction</span>
          <span class="service-description">Spaces designed for living</span>
          <span class="service-arrow">↗︎</span>
        </a>

        <a href="#contact" class="service-item">
          <span class="service-number">02</span>
          <span class="service-name">Commercial Construction</span>
          <span class="service-description">Built for business and growth</span>
          <span class="service-arrow">↗︎</span>
        </a>

        <a href="#contact" class="service-item">
          <span class="service-number">03</span>
          <span class="service-name">Design & Build</span>
          <span class="service-description">From concept to completion</span>
          <span class="service-arrow">↗︎</span>
        </a>

        <a href="#contact" class="service-item">
          <span class="service-number">04</span>
          <span class="service-name">Renovation & Remodeling</span>
          <span class="service-description">Reimagining existing spaces</span>
          <span class="service-arrow">↗︎</span>
        </a>

      </div>

      <div class="services-footer">
        <span>THOUGHTFUL BY DESIGN.</span>
        <span>PRECISE IN EXECUTION.</span>
      </div>

    </section>

    <!-- PROJECT INQUIRY FUNNEL -->
    <section class="inquiry-section" id="project-inquiry">
      <div class="inquiry-top">
        <div class="inquiry-label"><span>05</span><span>START A PROJECT</span></div>
        <span class="inquiry-note">A FEW DETAILS TO GET US STARTED</span>
      </div>

      <div class="inquiry-intro">
        <p class="inquiry-eyebrow">YOUR NEXT PROJECT STARTS HERE.</p>
        <h2>Tell us what<br />you're <span>building.</span></h2>
        <p>Share a few details about your project. We'll use this information to understand your goals and prepare for the next conversation.</p>
      </div>

      <div class="inquiry-layout">
        <aside class="inquiry-aside">
          <span class="inquiry-aside-number">N / 01</span>
          <h3>Good projects<br />start with a<br /><em>conversation.</em></h3>
          <p>Complete the short project brief and give our team a clearer picture of what you have in mind.</p>
          <div class="inquiry-aside-bottom"><span> NORTHLINE CONSTRUCTION </span><span>BUILT FOR WHAT'S NEXT.</span></div>
        </aside>

        <div class="inquiry-form-panel">
          <div class="inquiry-progress">
            <div class="inquiry-progress-copy"><span id="inquiry-step-label">STEP 01 / 04</span><span id="inquiry-progress-percent">25%</span></div>
            <div class="inquiry-progress-track"><span id="inquiry-progress-bar"></span></div>
          </div>

          <form id="project-inquiry-form" novalidate>
            <div class="inquiry-step is-active" data-step="1">
              <p class="inquiry-step-kicker">FIRST, THE BIG PICTURE</p>
              <h3>What type of project<br />are you planning?</h3>
              <p class="inquiry-help">Choose the option that best describes your project.</p>
              <div class="inquiry-choice-grid">
                <label class="inquiry-choice"><input type="radio" name="projectType" value="Residential Construction" required><span class="choice-index">01</span><strong>Residential</strong><small>New home or residential property</small><i>↗</i></label>
                <label class="inquiry-choice"><input type="radio" name="projectType" value="Commercial Construction"><span class="choice-index">02</span><strong>Commercial</strong><small>Office, retail, or business space</small><i>↗</i></label>
                <label class="inquiry-choice"><input type="radio" name="projectType" value="Design & Build"><span class="choice-index">03</span><strong>Design & Build</strong><small>From concept through construction</small><i>↗</i></label>
                <label class="inquiry-choice"><input type="radio" name="projectType" value="Renovation & Remodeling"><span class="choice-index">04</span><strong>Renovation</strong><small>Upgrade or remodel an existing space</small><i>↗</i></label>
                <label class="inquiry-choice inquiry-choice-wide"><input type="radio" name="projectType" value="Other / Not sure yet"><span class="choice-index">05</span><strong>Not sure yet</strong><small>I'd like to discuss the possibilities</small><i>↗</i></label>
              </div>
              <p class="inquiry-error" aria-live="polite"></p>
            </div>

            <div class="inquiry-step" data-step="2">
              <p class="inquiry-step-kicker">A LITTLE MORE ABOUT IT</p>
              <h3>Help us understand<br />the scope.</h3>
              <p class="inquiry-help">These details help us understand the scale of your project.</p>
              <div class="inquiry-fields">
                <label>PROJECT LOCATION<input name="location" type="text" placeholder="City / Province" required></label>
                <label>ESTIMATED PROJECT SIZE<select name="projectSize" required><option value="">Select project size</option><option>Below 100 sqm</option><option>100–250 sqm</option><option>251–500 sqm</option><option>501–1,000 sqm</option><option>Above 1,000 sqm</option><option>Not sure yet</option></select></label>
                <label>ESTIMATED BUDGET<select name="budget" required><option value="">Select your budget range</option><option>Below ₱1 million</option><option>₱1 million – ₱3 million</option><option>₱3 million – ₱5 million</option><option>₱5 million – ₱10 million</option><option>₱10 million+</option><option>To be discussed</option></select></label>
              </div>
              <p class="inquiry-error" aria-live="polite"></p>
            </div>

            <div class="inquiry-step" data-step="3">
              <p class="inquiry-step-kicker">TIMING & PROJECT DETAILS</p>
              <h3>What's your<br />ideal timeline?</h3>
              <p class="inquiry-help">No pressure if your plans are still taking shape.</p>
              <div class="inquiry-fields">
                <label>WHEN WOULD YOU LIKE TO START?<select name="timeline" required><option value="">Select preferred timeline</option><option>As soon as possible</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>Within 6–12 months</option><option>Just exploring for now</option></select></label>
                <label class="field-full">TELL US ABOUT YOUR PROJECT<textarea name="projectDetails" rows="5" placeholder="Share your ideas, requirements, or anything we should know..." required></textarea></label>
              </div>
              <p class="inquiry-error" aria-live="polite"></p>
            </div>

            <div class="inquiry-step" data-step="4">
              <p class="inquiry-step-kicker">LASTLY, HOW CAN WE REACH YOU?</p>
              <h3>Who should we<br />get in touch with?</h3>
              <p class="inquiry-help">We'll use these details to follow up about your project.</p>
              <div class="inquiry-fields">
                <label>FULL NAME<input name="fullName" type="text" autocomplete="name" placeholder="Your name" required></label>
                <label>EMAIL ADDRESS<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label>
                <label>PHONE NUMBER<input name="phone" type="tel" autocomplete="tel" placeholder="+63 9XX XXX XXXX" required></label>
                <label>BEST WAY TO CONTACT YOU<select name="contactMethod" required><option value="">Choose one</option><option>Phone call</option><option>Email</option><option>Text message</option></select></label>
              </div>
              <label class="inquiry-consent"><input type="checkbox" name="consent" required><span>I agree to be contacted by Northline Construction regarding this project inquiry.</span></label>
              <p class="inquiry-error" aria-live="polite"></p>
            </div>

            <div class="inquiry-form-footer">
              <button class="inquiry-back" type="button" id="inquiry-back" disabled>← BACK</button>
              <span class="inquiry-secure-note">PROJECT INQUIRY / NORTHLINE</span>
              <button class="inquiry-next" type="button" id="inquiry-next">CONTINUE <span>↗</span></button>
            </div>
          </form>

          <div class="inquiry-success" id="inquiry-success" hidden aria-live="polite">
            <span class="success-mark">✓</span>
            <p class="inquiry-step-kicker">INQUIRY COMPLETED</p>
            <h3>Thanks for<br />sharing your <em>vision.</em></h3>
            <p>Your project brief has been captured in this demo. In a live setup, this is where Northline's team would receive your inquiry and follow up.</p>
            <div class="success-reference"><span>REFERENCE NUMBER</span><strong id="inquiry-reference">NL-000000</strong></div>
            <div class="success-summary" id="inquiry-summary"></div>
            <button type="button" class="inquiry-next" id="inquiry-restart">START ANOTHER INQUIRY <span>↗</span></button>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACT SECTION -->
    <section class="contact-section" id="contact">

      <div class="contact-top">
        <div class="contact-label">
          <span>06</span>
          <span>GET IN TOUCH</span>
        </div>

        <span class="contact-note">HAVE A PROJECT IN MIND?</span>
      </div>

      <div class="contact-heading-wrap">
        <p class="contact-eyebrow">LET'S CREATE SOMETHING MEANINGFUL.</p>

        <h2 class="contact-heading">
          Let's build<br />
          <span>what's next.</span>
        </h2>
      </div>

      <div class="contact-bottom">

        <div class="contact-message">
          <p>
            Have a project in mind? We'd love to hear about it.
            Tell us what you're planning and let's start a conversation.
          </p>

          <a href="#project-inquiry" class="contact-cta">
            START A PROJECT
            <span>↗︎</span>
          </a>
        </div>

        <div class="contact-details">
          <div class="contact-detail">
            <span>EMAIL</span>
            <a href="mailto:hello@northlineconstruction.com">
              hello@northlineconstruction.com
            </a>
          </div>

          <div class="contact-detail">
            <span>LOCATION</span>
            <p>Philippines</p>
          </div>
        </div>

      </div>

    </section>
  </main>

  <!-- FOOTER -->
  <footer class="site-footer">

    <div class="footer-main">

      <div class="footer-brand">
        <a href="#home" class="footer-logo">
          NORTHLINE<span>.</span>
        </a>
        <p>CONSTRUCTION</p>
        <span class="footer-tagline">Built for what’s next.</span>
      </div>

      <div class="footer-navigation">
        <span class="footer-heading">EXPLORE</span>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#services">Services</a>
        <a href="#project-inquiry">Start a Project</a>
        <a href="#contact">Contact</a>
      </div>

      <div class="footer-contact">
        <span class="footer-heading">GET IN TOUCH</span>
        <a href="mailto:hello@northlineconstruction.com">
          hello@northlineconstruction.com
        </a>
        <span>Philippines</span>
      </div>

      <div class="footer-back-top">
        <a href="#home">BACK TO TOP <span>↑</span></a>
      </div>

    </div>

    <div class="footer-bottom">
      <span>© 2026 NORTHLINE CONSTRUCTION</span>
      <span>THOUGHTFUL BY DESIGN. PRECISE IN EXECUTION.</span>
      <span>ALL RIGHTS RESERVED.</span>
    </div>

  </footer>
`;

initSmoothScroll();
initAnimations();
initProjectInquiry();
