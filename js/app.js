(() => {
  "use strict";

  /*
   * WhatsApp de TECNOFORZA SRL
   *
   * Número local: 2983 459673
   * Formato internacional para WhatsApp Argentina:
   * 54 + 9 + código de área + número
   */
  const WHATSAPP_NUMBER = "5492983459673";

  const services = {
    tableros: {
      label: "Tableros eléctricos",
      title: "Desarrollo de tableros eléctricos",
      image: "assets/img/tableros-electricos.webp",
      description:
        "Diseñamos y construimos tableros para distribución de energía y control, adaptados al espacio y a las necesidades de cada instalación.",
      items: [
        "Distribución de energía y control.",
        "Gabinetes e integración de componentes.",
        "Diseño adaptado a la instalación.",
        "Construcción de soluciones integrales."
      ]
    },

    obras: {
      label: "Obras industriales",
      title: "Proyectos y montajes electromecánicos",
      image: "assets/img/obras-industriales.webp",
      description:
        "Proyectamos, calculamos, diseñamos y ejecutamos montajes de equipos e instalaciones electromecánicas industriales.",
      items: [
        "Ingeniería y proyecto.",
        "Montaje de instalaciones.",
        "Asesoramiento y provisión de materiales.",
        "Puesta en marcha y modalidad llave en mano."
      ]
    },

    iluminacion: {
      label: "Iluminación",
      title: "Iluminación interior y exterior",
      image: "assets/img/iluminacion.webp",
      description:
        "Soluciones de iluminación para espacios industriales, comerciales, exteriores e interiores.",
      items: [
        "Industrial y comercial.",
        "Exterior, vial y fachadas.",
        "Emergencia y áreas de trabajo.",
        "Oficinas y aplicaciones decorativas."
      ]
    },

    mediciones: {
      label: "Mediciones eléctricas",
      title: "Medición, diagnóstico e informes técnicos",
      image: "assets/img/mediciones-electricas.webp",
      description:
        "Realizamos mediciones e informes para mantenimiento, diagnóstico, seguridad y habilitaciones.",
      items: [
        "Sistemas de puesta a tierra y descargadores.",
        "Informes termográficos.",
        "Resistencia de aislación.",
        "Informes técnicos y cálculo de simultaneidad."
      ]
    },

    automatizacion: {
      label: "Automatización",
      title: "Control y automatización industrial",
      image: "assets/img/automatizacion.webp",
      description:
        "Implementamos y mantenemos sistemas de automatización y control para equipos y procesos industriales.",
      items: [
        "PLC.",
        "Sistemas de seguridad y enclavamientos.",
        "Variadores y arranques suaves.",
        "Sistemas electroneumáticos y corrección de factor de potencia."
      ]
    }
  };

  /*
   * Elementos principales
   */
  const dialog = document.getElementById("service-dialog");
  const content = document.getElementById("service-dialog-content");
  const menuButton = document.querySelector(".menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  const contactForm = document.getElementById("contact-form");
  const messageField = contactForm?.querySelector(
    '#consulta, [name="consulta"], [name="mensaje"]'
  );

  /*
   * Modal de servicios
   */
  document.querySelectorAll("[data-service]").forEach((button) => {
    button.addEventListener("click", () => {
      const service = services[button.dataset.service];

      if (!service || !dialog || !content) return;

      content.innerHTML = `
        <article class="service-detail">
          <div class="service-detail__image">
            <img src="${service.image}" alt="${service.title}">
          </div>

          <div class="service-detail__body">
            <span>${service.label}</span>
            <h2>${service.title}</h2>
            <p>${service.description}</p>

            <ul>
              ${service.items
                .map((item) => `<li>${item}</li>`)
                .join("")}
            </ul>

            <a
              class="button button--primary"
              href="#contacto"
              data-close-service
              data-consult-service="${service.title}"
            >
              Consultar este servicio
            </a>
          </div>
        </article>
      `;

      dialog.showModal();
    });
  });

  const closeDialogButton = document.querySelector(".dialog-close");

  if (closeDialogButton && dialog) {
    closeDialogButton.addEventListener("click", () => {
      dialog.close();
    });
  }

  if (dialog) {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  if (content && dialog) {
    content.addEventListener("click", (event) => {
      const consultButton = event.target.closest("[data-consult-service]");

      if (consultButton && messageField) {
        const serviceName = consultButton.dataset.consultService;

        if (!messageField.value.trim()) {
          messageField.value =
            `Quiero consultar por el servicio: ${serviceName}.`;
        }
      }

      if (event.target.closest("[data-close-service]")) {
        dialog.close();
      }
    });
  }

  /*
   * Menú mobile
   */
  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", () => {
      const expanded =
        menuButton.getAttribute("aria-expanded") === "true";

      menuButton.setAttribute(
        "aria-expanded",
        String(!expanded)
      );

      mobileMenu.hidden = expanded;
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        mobileMenu.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  /*
   * Formulario -> WhatsApp
   */
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const formData = new FormData(contactForm);

      const nombre =
        String(formData.get("nombre") || "").trim();

      const empresa =
        String(formData.get("empresa") || "").trim();

      const telefono =
        String(formData.get("telefono") || "").trim();

      const email =
        String(formData.get("email") || "").trim();

      const consultaField = contactForm.querySelector(
        '#consulta, [name="consulta"], [name="mensaje"]'
      );

      const mensaje =
        String(
          consultaField?.value ||
          formData.get("consulta") ||
          formData.get("mensaje") ||
          ""
        ).trim();

      if (!mensaje) {
        if (consultaField) {
          consultaField.focus();
          consultaField.reportValidity?.();
        }
        return;
      }

      const whatsappMessage = [
        "Hola TECNOFORZA SRL, quiero realizar una consulta desde la página web.",
        "",
        `Nombre: ${nombre}`,
        `Empresa: ${empresa || "No informada"}`,
        `Teléfono: ${telefono}`,
        `Email: ${email || "No informado"}`,
        "",
        "Consulta:",
        mensaje
      ].join("\n");

      const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

      /*
       * Al tratarse de una acción iniciada por el usuario,
       * WhatsApp abrirá la conversación con el texto ya preparado.
       * El usuario confirma el envío desde WhatsApp.
       */
      window.location.href = whatsappURL;
    });
  }

  /*
   * Año del footer
   */
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
