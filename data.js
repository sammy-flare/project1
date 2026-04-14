const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

if (hamburger && menu) {
  const closeMenu = () => {
    menu.classList.remove("show");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
  };

  hamburger.addEventListener("click", function () {
    const isOpen = menu.classList.toggle("show");
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", isOpen);
  });

  menu.querySelectorAll("a, button").forEach(function (item) {
    item.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });
}

const quoteForm = document.querySelector(".quote-form");

if (quoteForm) {
  const fieldNames = {
    fullName: "Full Name",
    email: "Email Address",
    phone: "Phone Number",
    origin: "Origin City",
    destination: "Destination City",
    serviceType: "Service Type",
    weight: "Estimated Weight (kg)",
  };

  const setFieldError = (field, message) => {
    let error = field.parentElement.querySelector(".field-error");

    if (!error) {
      error = document.createElement("small");
      error.className = "field-error";
      error.style.color = "red";
      error.style.fontSize = "10px";
      error.style.fontWeight = "400";
      field.parentElement.appendChild(error);
    }

    error.textContent = message;
  };

  const clearFieldError = (field) => {
    const error = field.parentElement.querySelector(".field-error");
    if (error) {
      error.textContent = "";
    }
  };

  const validateField = (field) => {
    const value = field.value.trim();
    const label = fieldNames[field.name] || "This field";

    if (field.required && !value) {
      setFieldError(field, `${label} is required.`);
      return false;
    }

    if (field.name === "email" && value) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        setFieldError(field, "Enter a valid email address.");
        return false;
      }
    }

    if (field.name === "weight" && value) {
      if (Number(value) <= 0) {
        setFieldError(field, "Weight must be greater than 0.");
        return false;
      }
    }

    clearFieldError(field);
    return true;
  };

  const fields = quoteForm.querySelectorAll("input, select");

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.parentElement.querySelector(".field-error")?.textContent) {
        validateField(field);
      }
    });
  });

  quoteForm.addEventListener("submit", (event) => {
    let hasError = false;

    fields.forEach((field) => {
      if (!validateField(field)) {
        hasError = true;
      }
    });

    if (hasError) {
      event.preventDefault();
    }
  });
}

