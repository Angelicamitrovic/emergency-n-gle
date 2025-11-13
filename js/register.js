const form = document.querySelector("form");

const fuldeNavnOutput = document.querySelector("#fulde_navn_output");
const emailOutput = document.querySelector("#email_output");
const adresseOutput = document.querySelector("#adresse_output");
const datoOutput = document.querySelector("#dato_output");
const nøgleOutput = document.querySelector("#nogle_type_output");
const nøgleFarveOutput = document.querySelector("#nogle_farve_output");
const vedhængOutput = document.querySelector("#vedhaeng_output");
const beskrivOutput = document.querySelector("#beskriv_output");

// CANCEL POPUP
function cancelPopup(event) {
  event.preventDefault();
  //   vis ikke browser-popup
  form.querySelector(":user-invalid").focus();
} // fokus på første

// SUBMIT - undgå refresh
// lav funktion der stopper refresh og nulstiller formulare
function handleSubmit(event) {
  event.preventDefault();
  // stop browser-refresh

  //   saml værdierne fra formularen
  const formData = new FormData(form);
  const fuldeNavn = formData.get("fulde_navn");
  const email = formData.get("email");
  const adresse = formData.get("adresse");
  const dato = formData.get("dato");
  const nøgle = formData.get("nogle_type");
  const nøgleFarve = formData.getAll("nogle_farve");
  const vedhæng = formData.get("vedhaeng");
  const beskriv = formData.get("beskriv");

  // vis værdierne i de rigtige output-felter
  fuldeNavnOutput.textContent = fuldeNavn;
  emailOutput.textContent = email;
  adresseOutput.textContent = adresse;
  datoOutput.textContent = dato;
  nøgleOutput.textContent = nøgle;
  nøgleFarveOutput.textContent = nøgleFarve;
  vedhængOutput.textContent = vedhæng;
  beskrivOutput.textContent = beskriv;

  //   RESET
  form.reset();
  // fjern alle værdier i formularen
}
// lyt efter fejl (invalid) i felterne inde i formen
// true = form holder møje med fejl direkte i felterne
form.addEventListener("invalid", cancelPopup, true);

// lyt efter submit-event og kør funktion
form.addEventListener("submit", handleSubmit);

function aabenBeskrivelse() {
  // 1. Få fat i radioknapperne og containeren
  const jaRadio = document.getElementById("ja");
  const beskrivContainer = document.getElementById("beskriv-container");

  // 2. Tjek om 'Ja'-knappen er valgt
  if (jaRadio.checked) {
    // Hvis 'Ja' er valgt: Vis containeren ved at fjerne 'hidden' klassen
    beskrivContainer.classList.remove("hidden");
  } else {
    // Hvis 'Nej' er valgt (eller intet er valgt): Skjul containeren ved at tilføje 'hidden' klassen
    beskrivContainer.classList.add("hidden");
  }
}

document.getElementById("ja").addEventListener("change", aabenBeskrivelse);
document.getElementById("nej").addEventListener("change", aabenBeskrivelse);
