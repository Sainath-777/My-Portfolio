// Mapping between English and Tamil project slugs
export const PROJECT_SLUGS = {
  "attendance-management-system-lms": "வருகைப்-பதிவு-மேலாண்மை-அமைப்பு",
  "8th-sem-attendance-system": "8வது-செமஸ்டர்-வருகைப்-பதிவு-அமைப்பு",
  "department-event-website-compsem": "துறை-நிகழ்வு-இணையதளம்-compsem",
  "docfin-management-system": "docfin-மேலாண்மை-அமைப்பு",
  "financial-management-system": "நிதி-மேலாண்மை-அமைப்பு",
  "renderping": "ரெண்டர்பிங்",
  "real-time-sign-language-recognition-system": "நேரடி-சைகை-மொழி-அடையாள-அமைப்பு",
  "ecommerce-web-application-wordpress-divi": "மின்னணு-வர்த்தக-இணைப்பாடு-wordpress",
  "blog-management-system": "வலைப்பதிவு-மேலாண்மை-அமைப்பு",
  "real-time-webchat-application": "நிகழ்நேர-இணைய-உரையாடல்-செயலி",
  "annamalai-university-cgpa-ogpa-calculator": "அண்ணாமலைப்-பல்கலைக்கழக-cgpa-கணிப்பான்",
  "email-spam-detection-random-forest": "ஸ்பாம்-மின்னஞ்சல்-கண்டறிதல்",
  "photography-studio-website": "புகைப்பட-ஸ்டுடியோ-இணையதளம்",
  "kabaddi-sports-website": "கபடி-விளையாட்டு-இணையதளம்",
  "ausmarthub-cordova-app": "ausmarthub-பயன்பாடு",
  "personal-portfolio-website": "தனிப்பட்ட-தொகுப்பு-இணையதளம்"
};

// Mapping between English and Tamil service IDs
export const SERVICE_SLUGS = {
  "cms": "cms-உருவாக்கம்",
  "web-development": "இணைய-வளர்ச்சி",
  "ui-ux": "ui-ux-வடிவமைப்பு",
  "fullstack": "முழு-தொகுப்பு-வளர்ச்சி",
  "pwa": "pwa-வளர்ச்சி",
  "ecommerce": "மின்வணிக-வளர்ச்சி",
  "modernization": "பயன்பாட்டு-நவீனப்படுத்தல்",
  "maintenance": "பராமரிப்பு-மற்றும்-ஆதரவு"
};

// Reverse mapping: Tamil slug -> English canonical slug / ID
export const TAMIL_TO_ENGLISH_PROJECT = Object.entries(PROJECT_SLUGS).reduce((acc, [en, ta]) => {
  acc[ta] = en;
  return acc;
}, {});

export const TAMIL_TO_ENGLISH_SERVICE = Object.entries(SERVICE_SLUGS).reduce((acc, [en, ta]) => {
  acc[ta] = en;
  return acc;
}, {});

// Helper function to resolve localized project slug
export function getProjectSlug(slug, lang = "en") {
  if (!slug) return "";
  const canonical = TAMIL_TO_ENGLISH_PROJECT[slug] || slug;
  if (lang === "ta") {
    return PROJECT_SLUGS[canonical] || canonical;
  }
  return canonical;
}

// Helper function to resolve localized service slug
export function getServiceSlug(id, lang = "en") {
  if (!id) return "";
  const canonical = TAMIL_TO_ENGLISH_SERVICE[id] || id;
  if (lang === "ta") {
    return SERVICE_SLUGS[canonical] || canonical;
  }
  return canonical;
}

// Resolve any slug/ID to canonical English
export function toEnglishProjectSlug(slug) {
  if (!slug) return "";
  return TAMIL_TO_ENGLISH_PROJECT[slug] || slug;
}

export function toEnglishServiceSlug(id) {
  if (!id) return "";
  return TAMIL_TO_ENGLISH_SERVICE[id] || id;
}

// Resolve any pathname (English or Tamil) to its canonical English route
export function getCanonicalPath(pathname) {
  if (!pathname) return "/";
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return pathname;
  }

  const clean = decoded.length > 1 ? decoded.replace(/\/$/, "") : decoded;

  if (clean === "/projects" || clean === "/திட்டங்கள்") return "/projects";
  if (clean === "/terminal") return "/terminal";
  if (clean === "/services" || clean === "/சேவைகள்") return "/services";
  if (clean === "/contact" || clean === "/தொடர்பு") return "/contact";
  if (clean === "/" || clean === "") return "/";

  if (clean.startsWith("/projects/") || clean.startsWith("/திட்டங்கள்/")) {
    const rawSlug = clean.startsWith("/projects/")
      ? clean.slice("/projects/".length)
      : clean.slice("/திட்டங்கள்/".length);
    const canonicalSlug = toEnglishProjectSlug(rawSlug.replace(/\/$/, ""));
    return `/projects/${canonicalSlug}`;
  }

  if (clean.startsWith("/services/") || clean.startsWith("/சேவைகள்/")) {
    const rawId = clean.startsWith("/services/")
      ? clean.slice("/services/".length)
      : clean.slice("/சேவைகள்/".length);
    const canonicalId = toEnglishServiceSlug(rawId.replace(/\/$/, ""));
    return `/services/${canonicalId}`;
  }

  return clean;
}
