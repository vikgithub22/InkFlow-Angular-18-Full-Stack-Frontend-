import { Injectable } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Injectable({
  providedIn: 'root'
})
export class AnimationService {

  fadeInUp(element: any, delay = 0) {
    gsap.from(element, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay
    });
  }

  staggerFadeUp(elements: any) {
    gsap.from(elements, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    });
  }

  pageTransition(element: any) {
    gsap.fromTo(element,
      { opacity: 0, scale: 0.98 },
      { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }
    );
  }

  hoverScale(element: any) {
    gsap.to(element, {
      scale: 1.05,
      duration: 0.3,
      ease: 'power2.out'
    });
  }

  scrollReveal(element: any) {
    gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
      },
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }
}