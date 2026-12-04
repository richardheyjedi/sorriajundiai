'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export default function Experience() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.12 },
      );

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        gsap.fromTo(
          element,
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              end: 'bottom 16%',
              toggleActions: 'play reverse play reverse',
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('.image-reveal').forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: 'inset(11% 0 11% 0)', scale: 1.04, opacity: 0.82 },
          {
            clipPath: 'inset(0% 0 0% 0)',
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 94%',
              end: 'bottom 18%',
              scrub: 0.8,
            },
          },
        );
      });

      gsap.to('.hero-orbit-left', {
        y: 130,
        rotate: 16,
        ease: 'none',
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 1.2 },
      });

      gsap.to('.hero-orbit-right', {
        y: -170,
        rotate: -12,
        ease: 'none',
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 1.2 },
      });

      gsap.to('.hero-note, .hero-rating-card', {
        y: -28,
        ease: 'none',
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 1 },
      });

      gsap.to('.clinic-seal, .care-media-note', {
        y: -34,
        rotate: 5,
        ease: 'none',
        scrollTrigger: { trigger: '.clinic-section', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
      });

      gsap.to('.treatment-card:nth-child(even)', {
        y: -16,
        ease: 'none',
        scrollTrigger: { trigger: '.treatment-grid', start: 'top bottom', end: 'bottom top', scrub: 1.3 },
      });

      gsap.to('.map-pin', {
        y: -8,
        ease: 'none',
        scrollTrigger: { trigger: '.location-map', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      });

      gsap.utils.toArray<HTMLElement>('.section-kicker').forEach((element) => {
        gsap.fromTo(
          element,
          { x: -18, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 90%', toggleActions: 'play reverse play reverse' },
          },
        );
      });

      ScrollTrigger.refresh();
    });

    return () => {
      context.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
