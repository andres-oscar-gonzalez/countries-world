"use strict";
const btn = document.querySelector(".btn-country");
const countriesContainer = document.querySelector(".countries");
const selectedCountry = document.querySelector(".selected");
const otherCountries = document.querySelector(".others");
const inputCountry = document.querySelector("#country");
const btnGo = document.querySelector(".btn");
const slideCarrousel = document.querySelector(".slide-carousel");
const euroCarousel = document.querySelector(".europe");
const americaSoSlider = document.querySelector(".sAmerica");
const americaNoSlider = document.querySelector(".nAmerica");
const WesternAsiaSlider = document.querySelector(".wAsia");
const regions = document.querySelectorAll(".regionSection");
const navMenu = document.querySelector(".nav");
const navbarBtn = document.querySelector(".navbar-toggle");
const btnCloseMenu = document.querySelector(".btn-close-menu");
const menuLinks = document.querySelectorAll(".nav__link");

// Spinner loader
const renderSpinner = function (parentEl) {
  const markup = `
     <div class="spinner">
       <span class="loader"></span>
     </div> 
  `;
  parentEl.innerHTML = "";
  parentEl.insertAdjacentHTML("beforeend", markup);
};

// Render Country
const renderCountry = function (data, className = "") {
  const html = `
      <article class="country ${className}">
              <img class="country__img" src="${data.flags.svg}" />
              <div class="country__data">
                <h3 class="country__name">${data.name.common}</h3>
                <h4 class="country__region">${data.region}</h4>
                <p class="country__row"><span>Population :</span>${(
                  +data.population / 1000000
                ).toFixed(1)}M people</p>
                <p class="country__row"><span>Lenguage :</span>${Object.values(
                  data.languages
                ).join(", ")}</p>
                <p class="country__row"><span>Currency :</span>${Object.values(
                  data.currencies
                )
                  .map((cur) => `${cur.name} (${cur.symbol})`)
                  .join(", ")}</p>
              </div>
            </article>
      `;
  selectedCountry.insertAdjacentHTML("beforeend", html);
  countriesContainer.style.opacity = 1;
};

// Render Neighbour Contry
const renderNeighbour = function (data) {
  const html = `
    <article class="country neighbour">
      <img class="country__img" src="${data[0].flags.svg}" />
      <div class="country__data">
        <h3 class="country__name">${data[0].name.common}</h3>
        <h4 class="country__region">${data[0].region}</h4>
        <p class="country__row"><span>Population :</span>${(
          +data[0].population / 1000000
        ).toFixed(1)}M people</p>
        <p class="country__row"><span>Lenguage :</span>${Object.values(
          data[0].languages
        ).join(", ")}</p>
        <p class="country__row"><span>Currency :</span>${Object.values(
          data[0].currencies
        )
          .map((cur) => `${cur.name} (${cur.symbol})`)
          .join(", ")}</p>
      </div>
    </article>      
      `;

  otherCountries.insertAdjacentHTML("beforeend", html);
};

const renderRegion = function (country, regionDom) {
  const html = `
    <div class="region-tab btnShowModal">
      <div class="flag">
        <img src="${country.flags.svg}" />
      </div>      
      <h3>${country.name.common}</h3>
      <p>${country.name.official}</p>
    </div>      
      `;

  regionDom.insertAdjacentHTML("beforeend", html);
};

const getCountryData = async function (country) {
  try {
    renderSpinner(selectedCountry);
    otherCountries.innerHTML = "";
    // Country Data
    const res = await fetch(`https://restcountries.com/v3.1/name/${country}`);
    if (!res.ok) throw new Error("Problem getting country");

    const [data] = await res.json();
    selectedCountry.innerHTML = "";
    renderCountry(data);

    const neighbours = data.borders;

    if (!neighbours) throw new Error("No neighbour found!");

    // ✅ attendre que tous les voisins soient chargés
    const neighbourData = await Promise.all(
      neighbours.map(async (code) => {
        const rep = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
        return await rep.json();
      })
    );

    // Show Neighbourg Flags
    neighbourData.forEach((d) => {
      renderNeighbour(d);
    });
  } catch (err) {
    console.log(err);
  }
};

getCountryData("Canada");

btnGo.addEventListener("click", async (e) => {
  e.preventDefault();
  selectedCountry.innerHTML = "";
  otherCountries.innerHTML = "";
  const country = inputCountry.value.trim();
  if (!country) return;
  await getCountryData(country);
});

// **** Display Regions ****/
const getCountriesByRegion = async function (reg, domElement) {
  try {
    // SPINNER pendant le chargement de la région
    renderSpinner(domElement);

    const res = await fetch(`https://restcountries.com/v3.1/subregion/${reg}`);
    if (!res.ok) throw new Error("Problem getting Region");

    const data = await res.json();

    // Nettoyage du spinner
    domElement.innerHTML = "";

    data.forEach((country) => {
      renderRegion(country, domElement);
    });

    // ✅ une fois tout fini, réinitialiser et relancer slick
    displayCarouselRegions(domElement);
  } catch (err) {
    console.log(err);
  }
};

// Display Popular Carousel movies
const displayCarouselRegions = function (domEle) {
  $(domEle).slick({
    infinite: true,
    autoplaySpeed: 5000,
    slidesToShow: 4,
    slidesToScroll: 4,
    dots: true,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1180,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
          arrows: false,
        },
      },
      {
        breakpoint: 880,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 580,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
        },
      },
    ],
  });
};

// Display Hero Carousel
// ***** Jquery Carousels*******
const displayCarouselHero = function () {
  $(".hero-carousel").slick({
    infinite: true,
    autoplaySpeed: 6000,
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: true,
    autoplay: true,
  });

  $(".hero-carousel .slick-prev").insertBefore(
    $(".hero-carousel").children().last()
  );
};

// *** Menu *** /

/* Function to give the target-section */
const selectedSection = function (id) {
  let targetSection = document.querySelector(id);
  console.log(targetSection);
  const top = targetSection.getBoundingClientRect().top + window.pageYOffset;
  window.scrollTo({
    top: top,
    behavior: "smooth",
  });
};

const regionsData = {
  sAmerica: {
    dom: document.querySelector(".sAmerica"),
    api: "South America",
  },
  nAmerica: {
    dom: document.querySelector(".nAmerica"),
    api: "North America",
  },
  europe: {
    dom: document.querySelector(".europe"),
    api: "Europe",
  },
  seEurope: {
    dom: document.querySelector(".seEurope"),
    api: "Southeast Europe",
  },
  eEurope: {
    dom: document.querySelector(".eEurope"),
    api: "Eastern Europe",
  },
  sEurope: {
    dom: document.querySelector(".sEurope"),
    api: "Southern Europe",
  },
  nEurope: {
    dom: document.querySelector(".nEurope"),
    api: "Northern Europe",
  },
  wAsia: {
    dom: document.querySelector(".wAsia"),
    api: "Western Asia",
  },
  easternAsia: {
    dom: document.querySelector(".easternAsia"),
    api: "Eastern Asia",
  },
  sEasternAsia: {
    dom: document.querySelector(".sEasternAsia"),
    api: "South-Eastern Asia",
  },
  eAfrica: {
    dom: document.querySelector(".eAfrica"),
    api: "Eastern Africa",
  },
  mAfrica: {
    dom: document.querySelector(".mAfrica"),
    api: "Middle Africa",
  },
  nAfrica: {
    dom: document.querySelector(".nAfrica"),
    api: "Northern Africa",
  },
  sAfrica: {
    dom: document.querySelector(".sAfrica"),
    api: "Southern Africa",
  },
  wAfrica: {
    dom: document.querySelector(".wAfrica"),
    api: "Western Africa",
  },
};

const getRegion = function () {
  for (const region of Object.values(regionsData)) {
    getCountriesByRegion(region.api, region.dom);
  }
};

getRegion();

/* Add actions to control menu  menu */
navbarBtn.addEventListener("click", function () {
  navMenu.classList.add("menu-open");
});

btnCloseMenu.addEventListener("click", function () {
  navMenu.classList.remove("menu-open");
});

menuLinks.forEach((item) => {
  item.addEventListener("click", function (e) {
    e.preventDefault();
    menuLinks.forEach((el) => el.classList.remove("activeSection"));
    item.classList.add("activeSection");
    const id = e.target.getAttribute("href");
    console.log(id);
    selectedSection(id);
  });
});
