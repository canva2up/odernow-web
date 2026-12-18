// Responsive variants live next to each original as name-320.webp / name-640.webp.
const fullWidth = (src: string) => (src.includes("hero-guest") ? 848 : 1264);
const variant = (src: string, w: number) => src.replace(/\.webp$/, `-${w}.webp`);

export const srcSet = (src: string) => `${variant(src, 320)} 320w, ${variant(src, 640)} 640w, ${src} ${fullWidth(src)}w`;
export const thumb = (src: string) => variant(src, 320);
