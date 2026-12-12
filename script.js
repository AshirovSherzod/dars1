/**
 * EduPro landing page interactions.
 * Each function has one responsibility to keep the code maintainable.
 */

const SELECTORS = {
  menuToggle: ".menu-toggle",
  navigation: ".navigation",
  navigationLinks: ".navigation a",
  signupForm: "#signupForm",
  formMessage: "#formMessage",
  currentYear: "#currentYear"
};

const ERROR_MESSAGES = {
  name: "Ism va familiyangizni to‘liq kiriting.",
  phone: "Telefon raqamingizni to‘g‘ri kiriting.",
  course: "Iltimos, kursni tanlang."
};

function initializeAOS() {
  if (typeof AOS === "undefined") return;

  AOS.init({
    duration: 750,
    easing: "ease-out-cubic",
    once: true,
    offset: 70
  });
}

function initializeMobileNavigation() {
  const menuToggle = document.querySelector(SELECTORS.menuToggle);
  const navigation = document.querySelector(SELECTORS.navigation);
  const navigationLinks = document.querySelectorAll(SELECTORS.navigationLinks);

  if (!menuToggle || !navigation) return;

  const closeMenu = () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Menyuni ochish");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Menyuni yopish" : "Menyuni ochish");
  });

  navigationLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function initializeCurrentYear() {
  const yearElement = document.querySelector(SELECTORS.currentYear);
  if (yearElement) yearElement.textContent = new Date().getFullYear();
}

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

function displayFormMessage(element, message, type) {
  element.textContent = message;
  element.className = `form-message ${type}`;
}

function validateSignupForm(form) {
  const fullName = form.elements.fullName.value.trim();
  const phone = form.elements.phone.value.trim();
  const course = form.elements.course.value;

  if (fullName.length < 3) return { isValid: false, message: ERROR_MESSAGES.name };
  if (!isValidPhone(phone)) return { isValid: false, message: ERROR_MESSAGES.phone };
  if (!course) return { isValid: false, message: ERROR_MESSAGES.course };

  return { isValid: true, message: "Arizangiz qabul qilindi! Tez orada siz bilan bog‘lanamiz." };
}

function initializeSignupForm() {
  const form = document.querySelector(SELECTORS.signupForm);
  const messageElement = document.querySelector(SELECTORS.formMessage);

  if (!form || !messageElement) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const validation = validateSignupForm(form);
    const messageType = validation.isValid ? "success" : "error";

    displayFormMessage(messageElement, validation.message, messageType);

    if (validation.isValid) {
      form.reset();
    }
  });
}

function initializeApp() {
  initializeAOS();
  initializeMobileNavigation();
  initializeCurrentYear();
  initializeSignupForm();
}

document.addEventListener("DOMContentLoaded", initializeApp);
