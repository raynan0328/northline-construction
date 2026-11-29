
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToSection } from './smooth-scroll.js';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {

  // =====================================
  // HERO TEXT REVEAL
  // =====================================

  const revealGroups = gsap.utils.toArray(
    '.hero-content .reveal-text'
  );

  revealGroups.forEach((element, index) => {
    const inner = element.querySelector('.reveal-inner');

    if (!inner) return;

    const mask = document.createElement('span');
    mask.className = 'reveal-mask';
    element.appendChild(mask);

    const timeline = gsap.timeline({
      delay: 0.3 + index * 0.5
    });

    timeline
      .to(mask, {
        scaleX: 1,
        duration: 0.9,
        ease: 'power3.inOut'
      })
      .set(mask, {
        transformOrigin: 'right'
      })
      .to(mask, {
        scaleX: 0,
        duration: 0.9,
        ease: 'power3.inOut'
      })
      .to(inner, {
        y: 0,
        duration: 1.1,
        ease: 'power3.out'
      }, '-=0.7');
  });


  // =====================================
  // DRAMATIC HERO IMAGE REVEAL
  // =====================================

  const heroImage = document.querySelector('.hero-image');
  const heroPhoto = heroImage?.querySelector('img');

  if (heroImage && heroPhoto) {
    const curtain = document.createElement('div');
    curtain.className = 'hero-image-curtain';
    heroImage.appendChild(curtain);

    gsap.set(heroPhoto, {
      scale: 1.3,
      transformOrigin: 'center center'
    });

    gsap.set(curtain, {
      xPercent: 0
    });

    const imageTimeline = gsap.timeline({
      delay: 0.3
    });

    imageTimeline
      .to(heroPhoto, {
        scale: 1,
        duration: 3.5,
        ease: 'power3.out'
      })
      .to(curtain, {
        xPercent: 105,
        duration: 2,
        ease: 'power4.inOut'
      }, '-=2.5');
  }


  // =====================================
  // ABOUT SECTION — SCROLL REVEALS
  // =====================================

  const aboutReveals = gsap.utils.toArray(
    '.about-section .reveal-text'
  );

  aboutReveals.forEach((element) => {
    const inner = element.querySelector('.reveal-inner');

    if (!inner) return;

    const mask = document.createElement('span');
    mask.className = 'reveal-mask';
    element.appendChild(mask);

    gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        once: true
      }
    })
      .to(mask, {
        scaleX: 1,
        duration: 0.85,
        ease: 'power3.inOut'
      })
      .set(mask, {
        transformOrigin: 'right'
      })
      .to(mask, {
        scaleX: 0,
        duration: 0.85,
        ease: 'power3.inOut'
      })
      .to(inner, {
        y: 0,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.65');
  });


  // ABOUT IMAGE REVEAL

  const aboutImage = document.querySelector('.about-image');
  const aboutPhoto = aboutImage?.querySelector('img');

  if (aboutImage && aboutPhoto) {
    gsap.fromTo(
      aboutPhoto,
      {
        scale: 1.25
      },
      {
        scale: 1,
        duration: 2.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: aboutImage,
          start: 'top 80%',
          once: true
        }
      }
    );

    gsap.fromTo(
      aboutImage,
      {
        clipPath: 'inset(0 100% 0 0)'
      },
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.8,
        ease: 'power4.inOut',
        scrollTrigger: {
          trigger: aboutImage,
          start: 'top 80%',
          once: true
        }
      }
    );
  }


  // =====================================
  // FEATURED PROJECTS — SCROLL ANIMATIONS
  // =====================================

  const projectItems = gsap.utils.toArray('.project-item');

  projectItems.forEach((project) => {
    const image = project.querySelector('.project-image');
    const photo = project.querySelector('img');
    const info = project.querySelector('.project-info');

    if (!image || !photo) return;

    // IMAGE REVEAL

    gsap.fromTo(
      image,
      {
        clipPath: 'inset(0 100% 0 0)'
      },
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.8,
        ease: 'power4.inOut',
        scrollTrigger: {
          trigger: project,
          start: 'top 80%',
          once: true
        }
      }
    );

    // SLOW IMAGE ZOOM

    gsap.fromTo(
      photo,
      {
        scale: 1.25
      },
      {
        scale: 1,
        duration: 3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: project,
          start: 'top 80%',
          once: true
        }
      }
    );

    // PROJECT INFORMATION REVEAL

    if (info) {
      gsap.from(info, {
        y: 35,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: info,
          start: 'top 90%',
          once: true
        }
      });
    }
  });


  // =====================================
  // SERVICES SECTION ANIMATIONS
  // =====================================

  gsap.from('.services-top > *', {
    y: 35,
    opacity: 0,
    duration: 0.9,
    stagger: 0.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.services-section',
      start: 'top 75%',
      once: true
    }
  });

  gsap.from('.services-heading', {
    y: 70,
    opacity: 0,
    duration: 1.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.services-heading-wrap',
      start: 'top 80%',
      once: true
    }
  });

  gsap.from('.service-item', {
    y: 35,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.services-list',
      start: 'top 80%',
      once: true
    }
  });

  gsap.from('.services-footer span', {
    y: 15,
    opacity: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.services-footer',
      start: 'top 90%',
      once: true
    }
  });


  // =====================================
  // CONTACT SECTION ANIMATIONS
  // =====================================

  gsap.from('.contact-top > *', {
    y: 25,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top 75%',
      once: true
    }
  });

  gsap.from('.contact-eyebrow', {
    y: 20,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-heading-wrap',
      start: 'top 80%',
      once: true
    }
  });

  gsap.from('.contact-heading', {
    y: 80,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-heading-wrap',
      start: 'top 75%',
      once: true
    }
  });

  gsap.from('.contact-message', {
    y: 35,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-bottom',
      start: 'top 85%',
      once: true
    }
  });

  gsap.from('.contact-details', {
    y: 35,
    opacity: 0,
    duration: 0.9,
    delay: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-bottom',
      start: 'top 85%',
      once: true
    }
  });


  // =====================================
  // FOOTER SECTION ANIMATIONS
  // =====================================

  // FOOTER BRAND REVEAL

  gsap.from('.footer-brand', {
    y: 35,
    autoAlpha: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.site-footer',
      start: 'top 85%',
      once: true
    }
  });

  // FOOTER NAVIGATION & CONTACT REVEAL

  gsap.from(
    '.footer-navigation, .footer-contact',
    {
      y: 30,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.footer-main',
        start: 'top 90%',
        once: true
      }
    }
  );

  // BACK TO TOP REVEAL

  gsap.from('.footer-back-top', {
    y: 20,
    autoAlpha: 0,
    duration: 0.8,
    delay: 0.3,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.footer-main',
      start: 'top 90%',
      once: true
    }
  });

  // COPYRIGHT REVEAL

  gsap.from('.footer-bottom > span', {
    y: 12,
    autoAlpha: 0,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.footer-bottom',
      start: 'top 95%',
      once: true
    }
  });


  // =====================================
  // FULLSCREEN NAVIGATION
  // =====================================

  const menuButton = document.querySelector('.menu-toggle');
  const menuOverlay = document.querySelector('.menu-overlay');
  const menuLinks = gsap.utils.toArray('.menu-links a');

  if (!menuButton || !menuOverlay) return;

  let menuOpen = false;
  let menuAnimating = false;

  // INITIAL MENU STATE

  gsap.set(menuOverlay, {
    autoAlpha: 0,
    clipPath: 'inset(0 0 100% 0)',
    pointerEvents: 'none'
  });

  gsap.set(menuLinks, {
    y: 45,
    autoAlpha: 0
  });


  // ONE TIMELINE FOR OPEN AND CLOSE

  const menuTimeline = gsap.timeline({
    paused: true,
    defaults: {
      ease: 'power4.inOut'
    }
  });

  menuTimeline
    .set(menuOverlay, {
      autoAlpha: 1
    })
    .to(menuOverlay, {
      clipPath: 'inset(0 0 0% 0)',
      duration: 1.1
    })
    .to(menuLinks, {
      y: 0,
      autoAlpha: 1,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out'
    }, '-=0.5');


  // OPEN MENU

  function openMenu() {
    if (menuOpen || menuAnimating) return;

    menuOpen = true;
    menuAnimating = true;

    menuButton.classList.add('is-active');
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation menu');

    menuOverlay.setAttribute('aria-hidden', 'false');
    menuOverlay.style.pointerEvents = 'auto';

    document.body.style.overflow = 'hidden';

    menuTimeline.eventCallback('onComplete', () => {
      menuAnimating = false;
    });

    menuTimeline.play();
  }


  // CLOSE MENU

  function closeMenu(afterClose) {
    if (!menuOpen) return;

    menuOpen = false;
    menuAnimating = true;

    menuButton.classList.remove('is-active');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');

    menuOverlay.setAttribute('aria-hidden', 'true');

    menuTimeline.eventCallback('onReverseComplete', () => {

      gsap.set(menuOverlay, {
        autoAlpha: 0,
        pointerEvents: 'none'
      });

      document.body.style.overflow = '';

      menuAnimating = false;

      // Continue navigation only after menu is fully closed.

      if (typeof afterClose === 'function') {
        afterClose();
      }
    });

    menuTimeline.reverse();
  }


  // MENU BUTTON

  menuButton.addEventListener('click', () => {
    if (menuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });


  // ONE-CLICK SECTION NAVIGATION

  menuLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();

      if (!menuOpen) return;

      const target = link.getAttribute('href');

      if (!target || !target.startsWith('#')) return;

      const destination = document.querySelector(target);

      if (!destination) return;

      closeMenu(() => {
        scrollToSection(destination);
      });
    });
  });


  // ESCAPE KEY

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu();
    }
  });

}
