(() => {
  "use strict";

  const services = {
    tableros: {
      label: "Tableros eléctricos",
      title: "Desarrollo de tableros eléctricos",
      image: "assets/img/tableros-electricos.webp",
      description: "Diseñamos y construimos tableros para distribución de energía y control, adaptados al espacio y a las necesidades de cada instalación.",
      items: ["Distribución de energía y control.", "Gabinetes e integración de componentes.", "Diseño adaptado a la instalación.", "Construcción de soluciones integrales."]
    },
    obras: {
      label: "Obras industriales",
      title: "Proyectos y montajes electromecánicos",
      image: "assets/img/obras-industriales.webp",
      description: "Proyectamos, calculamos, diseñamos y ejecutamos montajes de equipos e instalaciones electromecánicas industriales.",
      items: ["Ingeniería y proyecto.", "Montaje de instalaciones.", "Asesoramiento y provisión de materiales.", "Puesta en marcha y modalidad llave en mano."]
    },
    iluminacion: {
      label: "Iluminación",
      title: "Iluminación interior y exterior",
      image: "assets/img/iluminacion.webp",
      description: "Soluciones de iluminación para espacios industriales, comerciales, exteriores e interiores.",
      items: ["Industrial y comercial.", "Exterior, vial y fachadas.", "Emergencia y áreas de trabajo.", "Oficinas y aplicaciones decorativas."]
    },
    mediciones: {
      label: "Mediciones eléctricas",
      title: "Medición, diagnóstico e informes técnicos",
      image: "assets/img/mediciones-electricas.webp",
      description: "Realizamos mediciones e informes para mantenimiento, diagnóstico, seguridad y habilitaciones.",
      items: ["Sistemas de puesta a tierra y descargadores.", "Informes termográficos.", "Resistencia de aislación.", "Informes técnicos y cálculo de simultaneidad."]
    },
    automatizacion: {
      label: "Automatización",
      title: "Control y automatización industrial",
      image: "assets/img/automatizacion.webp",
      description: "Implementamos y mantenemos sistemas de automatización y control para equipos y procesos industriales.",
      items: ["PLC.", "Sistemas de seguridad y enclavamientos.", "Variadores y arranques suaves.", "Sistemas electroneumáticos y corrección de factor de potencia."]
    }
  };

  const dialog = document.getElementById("service-dialog");
  const content = document.getElementById("service-dialog-content");
  const menuButton = document.querySelector(".menu-button");
  const mobileMenu = document.getElementById("mobile-menu");

  document.querySelectorAll("[data-service]").forEach(button => {
    button.addEventListener("click", () => {
      const service = services[button.dataset.service];
      if (!service) return;
      content.innerHTML = `
        <article class="service-detail">
          <div class="service-detail__image"><img src="${service.image}" alt="${service.title}"></div>
          <div class="service-detail__body">
            <span>${service.label}</span>
            <h2>${service.title}</h2>
            <p>${service.description}</p>
            <ul>${service.items.map(item => `<li>${item}</li>`).join("")}</ul>
            <a class="button button--primary" href="#contacto" data-close-service>Consultar este servicio</a>
          </div>
        </article>`;
      dialog.showModal();
    });
  });

  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  content.addEventListener("click", e => { if (e.target.closest("[data-close-service]")) dialog.close(); });

  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.hidden = expanded;
  });

  mobileMenu.addEventListener("click", e => {
    if (e.target.closest("a")) {
      mobileMenu.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
