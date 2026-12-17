
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  const progressBar = document.getElementById("progressBar");
  const navLinks = document.querySelectorAll(".nav-link");
  const navCurrent = document.getElementById("navCurrent");
  const sections = document.querySelectorAll("main section[id]");
  const menuToggle = document.getElementById("menuToggle");
  const sideNav = document.getElementById("sideNav");

  // LOADER
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 500);
  });

  // MENU MOBILE
  menuToggle.addEventListener("click", () => {
    sideNav.classList.toggle("open");
    document.body.classList.toggle("menu-open");
  });

  // CHIUSURA MENU QUANDO SI CLICCA UN LINK
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      sideNav.classList.remove("open");
      document.body.classList.remove("menu-open");
    });
  });

  // BARRA DI AVANZAMENTO
  function updateProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
      ? (scrollTop / scrollHeight) * 100
      : 0;

    progressBar.style.width = `${progress}%`;
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // NAVIGAZIONE ATTIVA
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const currentId = entry.target.id;
      const activeLink = document.querySelector(
        `.nav-link[href="#${currentId}"]`
      );

      if (activeLink) {
        navLinks.forEach(link => link.classList.remove("active"));
        activeLink.classList.add("active");

        const index = [...navLinks].indexOf(activeLink);
        navCurrent.textContent =
          `${String(index).padStart(2, "0")} / 07`;
      }
    });
  }, {
    rootMargin: "-35% 0px -50% 0px"
  });

  sections.forEach(section => navObserver.observe(section));

  // ANIMAZIONI ALLO SCORRIMENTO
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
  });

  // CONTATORI ANIMATI
  const statObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.count);
      const duration = 1600;
      const start = performance.now();

      function animateCounter(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);

        counter.textContent = Math.floor(target * eased);

        if (progress < 1) {
          requestAnimationFrame(animateCounter);
        } else {
          counter.textContent = target.toLocaleString("it-IT");
        }
      }

      requestAnimationFrame(animateCounter);
      statObserver.unobserve(counter);
    });
  }, {
    threshold: 0.5
  });

  document.querySelectorAll(".stat-number").forEach(counter => {
    statObserver.observe(counter);
  });

  // CONFRONTO INTERATTIVO: A FAVORE / CONTRARI
  const debateTabs = document.querySelectorAll(".debate-tab");
  const debateContent = document.getElementById("debateContent");

  const debateData = {
    pro: {
      label: "LA POSIZIONE FAVOREVOLE",
      title: "La pena più severa per i crimini più gravi.",
      text: "Chi la sostiene richiama la proporzionalità della punizione, la sicurezza pubblica e la possibilità di scoraggiare i reati più gravi."
    },
    con: {
      label: "LA POSIZIONE CONTRARIA",
      title: "Il diritto alla vita non dovrebbe essere cancellato.",
      text: "Chi la rifiuta sottolinea il rischio di errori giudiziari irreversibili, la tutela dei diritti umani, le disuguaglianze e la possibilità di rieducazione."
    }
  };

  debateTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const selected = tab.dataset.tab;
      const data = debateData[selected];

      debateTabs.forEach(item => item.classList.remove("active"));
      tab.classList.add("active");

      debateContent.style.animation = "none";
      void debateContent.offsetWidth;
      debateContent.style.animation = "fadeIn .3s ease";

      debateContent.innerHTML = `
        <span class="debate-content-label">${data.label}</span>
        <h4>${data.title}</h4>
        <p>${data.text}</p>
      `;
    });
  });

  // RIFLESSIONE FINALE
  const reflectionChoices = document.querySelectorAll(".reflection-choice");
  const reflectionResult = document.getElementById("reflectionResult");

  const reflectionMessages = {
    favorevole:
      "Hai scelto la posizione favorevole. Rifletti su come conciliare giustizia, sicurezza e tutela dei diritti.",
    contrario:
      "Hai scelto la posizione contraria. Rifletti sul ruolo dello Stato, sul diritto alla vita e sulla possibilità di rieducazione.",
    incerto:
      "Non avere ancora una posizione è legittimo. Conoscere entrambe le prospettive è il primo passo per costruire un'opinione consapevole."
  };

  reflectionChoices.forEach(button => {
    button.addEventListener("click", () => {
      const choice = button.dataset.choice;

      reflectionChoices.forEach(item => {
        item.classList.remove("selected");
      });

      button.classList.add("selected");
      reflectionResult.textContent = reflectionMessages[choice];
    });
  });

  // CHIUSURA MENU SE SI PREME ESC
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      sideNav.classList.remove("open");
      document.body.classList.remove("menu-open");
    }
  });
});
