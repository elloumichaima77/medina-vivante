// ==========================================================
// Validation accessible du formulaire de réservation
// - On utilise la validation native (required, type="email"…)
//   et on remplace seulement l'affichage des messages.
// - Chaque erreur est reliée à son champ (aria-describedby).
// - Aucun envoi réel : il n'y a pas de backend.
// ==========================================================

const MESSAGES = {
  valueMissing: "Ce champ est obligatoire.",
  typeMismatch: "Le format n'est pas valide (exemple : nom@domaine.tn).",
  rangeUnderflow: "La valeur est trop petite.",
  rangeOverflow: "La valeur est trop grande.",
  tooShort: "Le texte est trop court.",
};

function getMessage(field) {
  // field.validity contient la raison de l'erreur (valueMissing, typeMismatch…)
  for (const reason in MESSAGES) {
    if (field.validity[reason]) return MESSAGES[reason];
  }
  return "Veuillez vérifier ce champ.";
}

function validateField(field) {
  const error = document.getElementById(`${field.id}-error`);
  if (!error) return true;

  const valid = field.checkValidity();
  field.setAttribute("aria-invalid", String(!valid));
  error.textContent = valid ? "" : getMessage(field);
  return valid;
}

export function initForm() {
  const form = document.querySelector("[data-form]");
  if (!form) return;

  const status = form.querySelector("[data-form-status]");
  const fields = form.querySelectorAll("input, select, textarea");

  // On désactive les bulles du navigateur pour afficher nos propres messages
  form.noValidate = true;

  // Date minimale = aujourd'hui
  const dateInput = form.querySelector("#date");
  if (dateInput) {
    dateInput.min = new Date().toISOString().slice(0, 10);
  }

  // Pré-sélection de l'artisan si on arrive depuis une fiche (?artisan=…)
  const artisanId = new URLSearchParams(window.location.search).get("artisan");
  const select = form.querySelector("#artisan");
  if (artisanId && select?.querySelector(`option[value="${CSS.escape(artisanId)}"]`)) {
    select.value = artisanId;
  }

  // Vérification quand l'utilisateur quitte ou modifie un champ
  fields.forEach((field) => {
    field.addEventListener("change", () => validateField(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const invalidFields = [...fields].filter((field) => !validateField(field));

    if (invalidFields.length > 0) {
      const plural = invalidFields.length > 1 ? "s" : "";
      status.className = "form-status form-status--error";
      status.textContent = `Le formulaire contient ${invalidFields.length} erreur${plural}. Corrigez le${plural} champ${plural} indiqué${plural}.`;
      invalidFields[0].focus();
      return;
    }

    status.className = "form-status form-status--success";
    status.textContent =
      "Merci ! Votre demande de réservation a bien été prise en compte. (Démonstration : aucune donnée n'est envoyée.)";
    form.reset();
    fields.forEach((field) => field.removeAttribute("aria-invalid"));
  });
}
