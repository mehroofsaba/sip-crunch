import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Mobile browser toolbars resize the viewport while scrolling; don't re-pin on every one.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
