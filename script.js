document.getElementById("year").textContent = new Date().getFullYear();

const translations = {
  pl: {
    eyebrow: "Fotografia IR",
    heading: "Zobacz siebie<br><em>w podczerwieni.</em>",
    description: "Nasza fotobudka powstała jako projekt studencki w ramach zajęć Intellectual Property and Entrepreneurship.",
    whereLabel: "Gdzie nas znaleźć",
    whereValue: "Parter, Budynek A, Wydział Fizyki UW",
    whenLabel: "Kiedy",
    whenValue: "Poniedziałek 14.12.2026, Wtorek 15.12.2026",
    hoursLabel: "Godziny",
    hoursValue: "11.00-15.00",
    pricingTitle: "Cennik",
    item1Title: "1 zdjęcie",
    item1Note: "Pojedyncze zdjęcie w formacie 100mm x 148mm na wysokiej jakości papierze fotograficznym",
    item1Price: "6 zł",
    item2Title: "3 zdjęcia",
    item2Note: "Pakiet 3 zdjęć w formacie 100mm x 148mm na wysokiej jakości papierze fotograficznym. Weź ze sobą znajomego i zapłaćcie mniej!",
    item2Price: "10 zł",
    paymentNote: "Płatność: gotówka lub BLIK na miejscu."
  },
  en: {
    eyebrow: "IR Photography",
    heading: "See yourself<br><em>in infrared.</em>",
    description: "Our photobooth was created as a student project for the Intellectual Property and Entrepreneurship course.",
    whereLabel: "Where to find us",
    whereValue: "Ground floor, Building A, Faculty of Physics, UW",
    whenLabel: "When",
    whenValue: "Monday 14.12.2026, Tuesday 15.12.2026",
    hoursLabel: "Hours",
    hoursValue: "11:00–15:00",
    pricingTitle: "Pricing",
    item1Title: "1 photo",
    item1Note: "Single photo (100mm × 148mm) on high-quality photo paper",
    item1Price: "6 PLN",
    item2Title: "3 photos",
    item2Note: "Bundle of 3 photos (100mm × 148mm) on high-quality photo paper. Bring a friend and pay less!",
    item2Price: "10 PLN",
    paymentNote: "Payment: cash or BLIK on site."
  }
};

const toggle = document.getElementById("lang-toggle");

function setLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
}

toggle.addEventListener("change", () => {
  setLanguage(toggle.checked ? "en" : "pl");
});
