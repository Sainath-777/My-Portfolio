import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import content from "./content.json";

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: content }
    },
    lng: "en",
    fallbackLng: "en",
    supportedLngs: ["en"],
    interpolation: { escapeValue: false }
  });
} else {
  i18n.addResourceBundle("en", "translation", content);
}

export default i18n;
