const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnsOpenModal = document.querySelectorAll(".btnShowModal");
const btnCloseModal = document.querySelector(".btn--close-modal");
const modalContent = document.querySelector(".modal__content");

// Modal window
const openModal = async function (e, country) {
  e.preventDefault();

  try {
    // 🔹 Affiche la modal
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");

    const res = await fetch(`https://restcountries.com/v3.1/name/${country}`);
    if (!res.ok) throw new Error("Problem getting country");

    const [data] = await res.json();
    setModalContent(data);
    console.log(data);
  } catch (error) {
    console.error("Error :", error);
  }
};

const setModalContent = function (country) {
  const html = `
   <div class="modalContent">
    <img src="${country.flags.svg}" />
    <div class="modalInfo">
    <h2>${country.name.common}</h2>
      <p><span>Population : </span>${(country.population / 1000000).toFixed(
        1
      )}M people</p>
      <p>Capital : <span>${country.capital}</span></p>
      <p>Languages : <span>${Object.values(country.languages).join(
        ", "
      )}</span></p>
      <p>Currencie : <span>${Object.values(country.currencies)
        .map((cur) => `${cur.name} (${cur.symbol})`)
        .join(", ")}</span></p>
        <p>Subregion : <span>${country.subregion}</span></p>     
    </div>
    <img class="coatArms" src="${country.coatOfArms.svg}" />
  </div>`;

  modalContent.insertAdjacentHTML("beforeend", html);
};

const closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
  // clear modal
  document.querySelector(".modal__content").innerHTML = "";
};

document.querySelectorAll(".regionSection").forEach((section) => {
  section.addEventListener("click", function (e) {
    const btn = e.target.closest(".btnShowModal");
    if (!btn) return;
    let titleCountry = btn.querySelector("h3").textContent;
    console.log("CLICK SUR DRAPEAU :", titleCountry);

    openModal(e, titleCountry);
  });
});

btnCloseModal.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

/*************************************************** */
/*************************************************** */
