export const BRAND = {
  name: "Grapper",
  url: "https://mygrapper.vercel.app",
  tagline: "Business discovery, connected.",
  description: "Discover businesses, enrich contact details, and turn your research into organized, exportable leads with Grapper.",
  colors: { ink: "#10251b", green: "#107c41", forest: "#185c37", accent: "#21a366", mint: "#91d5a7", paper: "#f5faf6" },
} as const;

// Copy earlier browser preferences once; existing Grapper preferences take priority.
export const BRAND_BOOTSTRAP_SCRIPT = `(function(){try{var legacy='leadscraper.';Object.keys(localStorage).forEach(function(k){if(k.indexOf(legacy)===0){var next='grapper.'+k.slice(legacy.length);if(localStorage.getItem(next)===null){localStorage.setItem(next,localStorage.getItem(k));}}});}catch(e){}try{var t=localStorage.getItem('grapper.theme');if(!t||t==='system'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.classList.toggle('dark',t==='dark');}catch(e){}try{var m=localStorage.getItem('grapper.motion')||'system';document.documentElement.dataset.motion=m;document.documentElement.dataset.motionReduced=String(m==='reduced'||m!=='full'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);}catch(e){}})();`;
