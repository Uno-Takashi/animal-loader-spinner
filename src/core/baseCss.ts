/**
 * CSS shared by every species. It goes into the same `<style>`, before the per-species CSS.
 *
 * Under reduced motion, the animation of every part of the artwork stops (the artwork without
 * animation is the "rest pose" defined by the per-species spec), and only a gentle pulse in the
 * brightness of the whole shows that it is still on screen.
 *
 * It lands where it is parsed as HTML (a style inside an SVG), so do not write less-than or
 * greater-than signs or ampersands.
 */
export const BASE_CSS = `
.rs-svg{display:block}
@keyframes rs-pulse{0%,100%{opacity:1}50%{opacity:.55}}
@media (prefers-reduced-motion:reduce){
.rs-svg *{animation:none!important}
.rs-svg{animation:rs-pulse 2.4s ease-in-out infinite}
}
`;
