import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      "welcome": "Welcome to our new Project!",
      "bugun biz": "Today we started a new project with i18n!"
    },
  },
  uz: {
    translation: {
      "welcome": "Bizning yangi loyihamizga xush kelibsiz!",
      "bugun biz": "Bugun biz i18n bilan yangi loyihan boshladik!"
    },
  },
  ru: {
    translation: {
      "welcome": "Добро пожаловать в наш новый проект!",
      "bugun biz": "Сегодня мы начали новый проект с i18n!"
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "uz", 

    interpolation: {
      escapeValue: false, 
    },
  });

export default i18n;
