export const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
export const reduceMotion = () => motionPreference.matches;
