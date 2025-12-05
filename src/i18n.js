import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  lng: "en",
  fallbackLng: "en",
  backend: {
    loadPath: "/Locales/{{lng}}/translation.json"
  },
  interpolation: { escapeValue: false }
});

export default i18n;
