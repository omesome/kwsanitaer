const contact = {
  company: "K + W Heizung und Sanitär-Installations GmbH",
  address: "Empter Weg 5, 48249 Dülmen",
  phoneLabel: "0 25 48 / 91 96 45",
  phoneHref: "tel:+492548919645",
  faxLabel: "0 25 48 / 91 96 47",
  email: "info@k-w-sanitaer.de",
};

const siteBase = new URL(".", document.currentScript?.src || window.location.href);
const siteUrl = (path) => new URL(path, siteBase).href;

const nav = [
  ["wasser", "Wasser", "wasser.html"],
  ["sanitaer", "Sanitär", "sanitaer.html"],
  ["waerme", "Wärme", "waerme.html"],
  ["klima", "Klima", "klima.html"],
  ["smarthome", "Smart Home", "smarthome.html"],
  ["wartung", "Wartung", "wartung.html"],
  ["karriere", "Karriere", "karriere.html"],
  ["kontakt", "Kontakt", "kontakt.html"],
];

const pages = {
  wasser: {
    eyebrow: "Wasser",
    title: "Trinkwasser, Leckortung und Abwasser sauber gelöst.",
    intro: "K + W installiert, saniert und prüft Wasserversorgungen mit Fokus auf dauerhaft sichere Funktion und hohe Wasserqualität.",
    points: ["Wasserversorgung für Stadtanschluss oder eigenen Brunnen", "Wasseraufbereitung bei hartem, eisenhaltigem oder belastetem Wasser", "Sanierung, Leckortung und Dokumentation bei Rohrschäden", "Kanalinspektion, Kanal-TÜV und grabenlose Inlinertechnik"],
    sections: [
      ["Installation", "Leitungen und Komponenten werden passend zum Gebäude geplant und mit langlebiger Technik ausgeführt."],
      ["Wasseraufbereitung", "Nach einer Wasserprobe werden Filter- und Reinigungsanlagen auf die vorhandenen Werte und Ihre Anforderungen abgestimmt."],
      ["Sanierung", "Gefährdete Leitungen werden kontrolliert. Bei Schäden erfolgt die Ortung per Feuchte-, Horch- oder Filtriergasmessung, anschließend wird schonend freigelegt und dokumentiert."],
      ["Abwasser", "Kanalinspektionen mit Kamera und zertifizierte Prüfbescheinigungen helfen, Schäden frühzeitig zu erkennen und Folgekosten zu vermeiden."],
    ],
  },
  sanitaer: {
    eyebrow: "Sanitär",
    title: "Vom ersten Gespräch bis zum fertigen Traumbad.",
    intro: "Ob Neubau, Modernisierung oder barrierearme Lösung: K + W plant und koordiniert Ihr Bad mit klaren Abläufen und einem fertigen Ergebnis aus einer Hand.",
    points: ["Individuelle Planung für Neubau und Modernisierung", "Bad-Ausstellung und Komponentenwahl mit Fachberatung", "Professionelle 3D-Raumplanung", "Koordination von Fliesenlegern, Maurern, Putzern und weiteren Gewerken"],
    steps: [
      {
        title: "Persönlicher Kontakt",
        text: "Ein erstes Gespräch, bei dem Sie uns Ihre Wünsche und Vorstellungen mitteilen und Pläne des Raumes für das geplante Badezimmer mitbringen. Hier können erste Ideen und Möglichkeiten besprochen und Kontaktdaten ausgetauscht werden. Auch die weitere Vorgehensweise sowie Termine werden besprochen.",
      },
      {
        title: "Vor-Ort-Begehung",
        text: "Wir kommen zu Ihnen und schauen uns gemeinsam mit Ihnen den Raum für das zukünftige Badezimmer an. So können wir direkt schon Empfehlungen geben. Außerdem können wir anhand der örtlichen Gegebenheiten einschätzen, wie eine Umsetzung am besten durchgeführt werden kann.",
      },
      {
        title: "Komponentenwahl",
        text: "Sie suchen sich in einer Badausstellung die gewünschten Komponenten für Ihr Traumbadezimmer aus. Lassen Sie sich vor Ort vom kompetenten Fachpersonal beraten. Dort können Sie alle Badprodukte vorab anfassen und ausprobieren, bevor Sie eine Entscheidung für Ihr Traumbadezimmer treffen.",
      },
      {
        title: "Raumplanung",
        text: "Aufgrund der gesammelten Informationen aus den vorangegangenen Schritten erstellen wir eine professionelle Planung des Badezimmers. Anhand dieser 3D-Planung können Sie schon vorab sehen, wie das Badezimmer aussehen wird, wenn es fertig ist.",
      },
      {
        title: "Umsetzung",
        text: "Wir beginnen mit der Umsetzung. Die vereinbarten Termine werden eingehalten und notwendige Fremdgewerke durch uns koordiniert. Natürlich halten wir Sie während der gesamten Umsetzung immer auf dem Laufenden.",
      },
      {
        title: "Abnahme",
        text: "Nach Fertigstellung übergeben wir Ihnen Ihr neues Traumbad: komplett fertig, sauber und einsatzbereit. Wir führen Ihnen die Funktionen der verbauten Komponenten vor. Ist alles zu Ihrer Zufriedenheit umgesetzt, können Sie von nun an Ihr neues Traumbad in vollen Zügen genießen.",
      },
    ],
    sections: [
      ["Ein Bad, das zum Alltag passt", "Familienzuwachs, altersgerechter Umbau oder einfach mehr Komfort: Die Planung berücksichtigt nicht nur Stil, sondern auch Nutzung, Pflege und langfristige Freude."],
      ["Sauber koordinierte Umsetzung", "Termine, Gewerke und Übergabe werden gebündelt. Das neue Bad wird sauber, fertig und einsatzbereit übergeben."],
      ["Förderung prüfen", "Bei barrierereduziertem Umbau können Förderprogramme relevant sein. K + W berät, ob das Vorhaben dazu passt."],
    ],
  },
  waerme: {
    eyebrow: "Wärme",
    title: "Moderne Heiztechnik für weniger Verbrauch und mehr Behaglichkeit.",
    intro: "Heizungsmodernisierung kann Energie und Kosten sparen. K + W berät zu passenden Systemen, Fördermöglichkeiten und nachhaltiger Technik.",
    points: ["Brennwerttechnik für Öl und Gas", "Solarthermie zur Warmwasserbereitung und Heizungsunterstützung", "Wärmepumpen und Erdwärme", "Kraft-Wärme-Kopplung und effiziente Anlagenoptimierung"],
    sections: [
      ["Effizient modernisieren", "Veraltete Heizungsanlagen verbrauchen unnötig viel Energie. Moderne Technik nutzt Rohstoffe besser und steigert den Wohnkomfort."],
      ["Erneuerbare Energie einbinden", "Solarthermie und Wärmepumpen können die Abhängigkeit von fossilen Brennstoffen senken und sind besonders im Neubau sowie bei Sanierungen interessant."],
      ["Förderung und Planung", "BAFA- und KfW-Programme ändern sich regelmäßig. K + W unterstützt bei der Auswahl geeigneter Technik und erklärt, welche Förderwege geprüft werden sollten."],
    ],
  },
  klima: {
    eyebrow: "Klima",
    title: "Angenehme Temperaturen und gesündere Raumluft.",
    intro: "Komfort-Klimageräte helfen, Hitze draußen zu lassen, die Konzentration zu verbessern und die Raumluft durch integrierte Filter zu reinigen.",
    points: ["Mobile Kompaktgeräte für flexible Einsätze", "Fest installierte Split-Klimageräte für hohe Leistung", "Luftfilter gegen Staub, Pollen und Bakterien", "Berechnung der benötigten Kühlleistung nach Raumgröße und Nutzung"],
    sections: [
      ["Mobile Kompaktgeräte", "Flexible Geräte auf Rollen führen Wärme über einen Schlauch nach außen und blasen gekühlte, gefilterte sowie entfeuchtete Luft in den Raum."],
      ["Split-Klimageräte", "Außen- und Innengeräte sind fest verbunden. Der Kompressor liegt außen, deshalb arbeiten die Innengeräte leise und effizient."],
      ["Umweltschutz", "K + W achtet auf umweltschonende Kältemittel und sparsame Geräte in hoher Energieeffizienzklasse."],
    ],
  },
  smarthome: {
    eyebrow: "Smart Home",
    title: "Ein intelligentes Zuhause für Komfort, Sicherheit und Energieersparnis.",
    intro: "Smart-Home-Systeme automatisieren Abläufe im Haus und vereinfachen manuelle Eingriffe, etwa bei Heizung, Licht, Sicherheit und Rollläden.",
    points: ["Bosch Smart Home als flexibles und zuverlässiges System", "Automatische Heizungssteuerung bei Zeitplänen und Fensteröffnung", "App-Steuerung für Komponenten und Szenarien", "Nachrüstbar per Funk in bestehende Immobilien"],
    sections: [
      ["Zentrale Steuerung", "Der Smart Home Controller vernetzt die Komponenten und übernimmt Regeln, Zeitpläne und Automationen."],
      ["Raumklima, Sicherheit, Licht", "Temperaturen, Überwachung, Beleuchtung und Rollläden können abgestimmt gesteuert werden."],
      ["Einfache Integration", "Funkbasierte Komponenten reduzieren Installationsaufwand und Schmutz, auch bei Bestandsgebäuden."],
    ],
  },
  wartung: {
    eyebrow: "Wartung",
    title: "Regelmäßige Wartung schützt Anlagen und senkt Folgekosten.",
    intro: "Technische Anlagen brauchen Wartung nach Herstellerangaben, damit Funktion, Lebensdauer und Effizienz erhalten bleiben.",
    points: ["Wartung von Heizungsanlagen, Pumpen und Hebeanlagen", "Service für Klimageräte und Filterwechsel", "Wartungspläne und automatische Erinnerung", "Reparaturen minimieren und Folgeschäden vermeiden"],
    sections: [
      ["Alles im Blick", "K + W hält technische Anlagen in Ordnung und vereinbart passende Wartungstermine für Ihr Gebäude."],
      ["Wartungsverträge", "Sie müssen sich keine Termine merken. Bei fälliger Wartung meldet sich K + W und stimmt den Termin mit Ihnen ab."],
    ],
  },
  karriere: {
    eyebrow: "Karriere",
    title: "Mitbauen an moderner Haustechnik.",
    intro: "K + W sucht neue Mitarbeiterinnen und Mitarbeiter in Festanstellung sowie Auszubildende im SHK-Handwerk.",
    points: ["Baustellenleiter (m/w/d)", "Anlagenmechaniker/in Sanitär-, Heizungs- und Klimatechnik", "Ausbildung Anlagenmechaniker/in SHK", "Direkter Kontakt bei Interesse oder Fragen"],
    sections: [
      ["Festanstellung", "Gesucht werden Baustellenleiter (m/w/d) und Anlagenmechaniker/in für Sanitär-, Heizungs- und Klimatechnik."],
      ["Ausbildung", "Für den Einstieg ins Handwerk bietet K + W Ausbildungsplätze zum Anlagenmechaniker/in SHK."],
    ],
  },
};

function header(page) {
  const items = nav.map(([key, label, href]) => `<a class="${page === key ? "active" : ""}" href="${siteUrl(href)}">${label}</a>`).join("");
  return `<header class="site-header">
    <a class="brand" href="${siteUrl("index.html")}" aria-label="K + W Startseite">
      <img class="brand-logo" src="${siteUrl("assets/logo-kw.png")}" alt="K + W Logo">
      <span><strong>Heizung & Sanitär</strong><small>Dülmen</small></span>
    </a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-nav">Menü</button>
    <nav id="site-nav" class="site-nav">${items}</nav>
  </header>`;
}

function footer() {
  return `<footer class="footer">
    <div class="footer-grid">
      <div>
        <p class="eyebrow">Kontakt</p>
        <h2>Bereit für Ihr Projekt?</h2>
        <p>Rufen Sie an oder schreiben Sie eine E-Mail. Auch außerhalb der Geschäftszeit ist die Rufnummer auf ein Notruftelefon geschaltet.</p>
      </div>
      <div class="contact-panel">
        <img class="footer-logo" src="${siteUrl("assets/logo-kw.png")}" alt="K + W Logo">
        <strong>${contact.company}</strong>
        <span>${contact.address}</span>
        <a href="${contact.phoneHref}">${contact.phoneLabel}</a>
        <a href="mailto:${contact.email}">${contact.email}</a>
        <small>Telefax: ${contact.faxLabel}</small>
      </div>
    </div>
    <div class="legal">© 2026 ${contact.company} · Modernisierte Konzeptseite</div>
  </footer>`;
}

function homePage() {
  const serviceCards = ["wasser", "sanitaer", "waerme", "klima", "smarthome", "wartung"].map((key) => {
    const page = pages[key];
    return `<a class="service-card" href="${siteUrl(`${key}.html`)}">
      <span>${page.eyebrow}</span>
      <h3>${page.title}</h3>
      <p>${page.intro}</p>
    </a>`;
  }).join("");

  return `${header("home")}
    <main>
      <section class="hero">
        <img src="${siteUrl("assets/service-technology.png")}" alt="Modernes Bad mit Haustechnik-Service">
        <div class="hero-copy">
          <p class="eyebrow">Seit über 30 Jahren in Dülmen</p>
          <h1>Haustechnik, die sich gut anfühlt und verlässlich funktioniert.</h1>
          <p>K + W ist Ihr Ansprechpartner für Sanitär, Heizung, erneuerbare Energien, Solaranlagen, Wasser, Klima, Smart Home und Wartung.</p>
          <div class="actions">
            <a class="button primary" href="${siteUrl("kontakt.html")}">Projekt anfragen</a>
            <a class="button secondary" href="${contact.phoneHref}">${contact.phoneLabel}</a>
          </div>
        </div>
      </section>
      <section class="notice">
        <strong>Wir stellen ein.</strong>
        <span>Aktuelle Ausschreibungen für Festanstellung und Ausbildung finden Sie im Karrierebereich.</span>
        <a href="${siteUrl("karriere.html")}">Offene Stellen ansehen</a>
      </section>
      <section class="intro-section">
        <div>
          <p class="eyebrow">Alles aus einer Hand</p>
          <h2>Von der Planung bis zur Durchführung.</h2>
        </div>
        <p>Bei Neubau, Altbausanierung, Heizungsanlage oder neuem Bad übernimmt K + W die technische Planung und koordiniert die benötigten Gewerke. So entsteht ein klarer Ablauf, statt einer nervenaufreibenden Baustelle.</p>
      </section>
      <section class="service-grid">${serviceCards}</section>
      <section class="split">
        <img src="${siteUrl("assets/hero-bath-heating.png")}" alt="Moderne Heiztechnik in einem Technikraum">
        <div>
          <p class="eyebrow">Beratung mit Weitblick</p>
          <h2>Technik passend zu heute und zu den nächsten Jahren.</h2>
          <p>Die Lösungsvorschläge berücksichtigen den aktuellen Stand der Technik, die voraussichtliche Entwicklung der nächsten Jahre und Ihre persönlichen Voraussetzungen.</p>
          <ul class="check-list">
            <li>Nachhaltige Lösungen für haustechnische Probleme</li>
            <li>Koordination von Fremdgewerken bei Bad und Heizung</li>
            <li>Notruftelefon außerhalb der Geschäftszeit</li>
          </ul>
        </div>
      </section>
      <section class="partners">
        <p class="eyebrow">Starke Partner</p>
        <div class="partner-logos">
          <a href="https://www.junkers.com" target="_blank" rel="noreferrer"><img src="${siteUrl("assets/partners/junkers-logo.jpg")}" alt="Junkers"></a>
          <a href="https://www.buderus.de" target="_blank" rel="noreferrer"><img src="${siteUrl("assets/partners/buderus-logo.jpg")}" alt="Buderus"></a>
          <a href="https://www.vaillant.de" target="_blank" rel="noreferrer"><img src="${siteUrl("assets/partners/vaillant-logo.jpg")}" alt="Vaillant"></a>
          <a href="https://www.viessmann.de/" target="_blank" rel="noreferrer"><img src="${siteUrl("assets/partners/viessmann-logo.png")}" alt="Viessmann"></a>
          <span>und viele weitere</span>
        </div>
      </section>
    </main>
    ${footer()}`;
}

function detailPage(key) {
  const page = pages[key];
  const list = page.points.map((item) => `<li>${item}</li>`).join("");
  const sections = page.sections.map(([title, copy]) => `<article><h3>${title}</h3><p>${copy}</p></article>`).join("");
  const steps = page.steps ? `<section class="steps-panel" aria-labelledby="steps-title">
    <div class="steps-heading">
      <h2 id="steps-title">Schritt für Schritt zum neuen Traumbad</h2>
    </div>
    <div class="step-buttons" role="tablist" aria-label="Schritte zum neuen Badezimmer">
      ${page.steps.map((step, index) => `<button class="step-button ${index === 0 ? "active" : ""}" type="button" role="tab" aria-selected="${index === 0 ? "true" : "false"}" aria-controls="step-text" data-step="${index}">
        <span>${index + 1}</span>
        <strong>${step.title}</strong>
      </button>`).join("")}
    </div>
    <article class="step-copy" id="step-text" role="tabpanel">
      <span>${String(1).padStart(2, "0")}</span>
      <h3>${page.steps[0].title}</h3>
      <p>${page.steps[0].text}</p>
    </article>
  </section>` : "";

  return `${header(key)}
    <main>
      <section class="page-hero">
        <div>
          <p class="eyebrow">${page.eyebrow}</p>
          <h1>${page.title}</h1>
          <p>${page.intro}</p>
          <div class="actions">
            <a class="button primary" href="${siteUrl("kontakt.html")}">Beratung anfragen</a>
            <a class="button secondary" href="${contact.phoneHref}">Anrufen</a>
          </div>
        </div>
        <ul class="feature-list">${list}</ul>
      </section>
      ${steps}
      <section class="content-grid">${sections}</section>
      <section class="cta-band">
        <div>
          <p class="eyebrow">Direktkontakt</p>
          <h2>Wir beraten Sie gern.</h2>
        </div>
        <a class="button primary" href="${siteUrl("kontakt.html")}">Kontakt aufnehmen</a>
      </section>
    </main>
    ${footer()}`;
}

function contactPage() {
  return `${header("kontakt")}
    <main>
      <section class="page-hero contact-hero">
        <div>
          <p class="eyebrow">Kontakt</p>
          <h1>Haben Sie Fragen? K + W hilft Ihnen gerne.</h1>
          <p>Rufen Sie an, schreiben Sie eine E-Mail oder senden Sie eine Nachricht. Auf Wunsch ruft K + W Sie zurück.</p>
        </div>
        <div class="contact-panel large">
          <strong>${contact.company}</strong>
          <span>${contact.address}</span>
          <a href="${contact.phoneHref}">${contact.phoneLabel}</a>
          <a href="mailto:${contact.email}">${contact.email}</a>
          <small>Telefax: ${contact.faxLabel}</small>
        </div>
      </section>
      <section class="form-section">
        <form class="contact-form">
          <label>Name<input required type="text" name="name"></label>
          <label>E-Mail<input required type="email" name="email"></label>
          <label>Telefon<input type="tel" name="phone"></label>
          <label>Nachricht<textarea required name="message" rows="6"></textarea></label>
          <label class="checkbox"><input required type="checkbox"> Ich stimme der Datenschutzerklärung zu.</label>
          <button class="button primary" type="submit">Nachricht vorbereiten</button>
          <p class="form-note">Dieses statische Konzept öffnet Ihre E-Mail-App mit den eingegebenen Daten.</p>
        </form>
      </section>
    </main>
    ${footer()}`;
}

function mount() {
  const page = document.body.dataset.page || "home";
  const app = document.querySelector("#app");
  app.innerHTML = page === "home" ? homePage() : page === "kontakt" ? contactPage() : detailPage(page);

  const menuButton = document.querySelector(".menu-button");
  const navEl = document.querySelector(".site-nav");
  menuButton.addEventListener("click", () => {
    const open = navEl.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });

  const stepButtons = [...document.querySelectorAll(".step-button")];
  const stepCopy = document.querySelector(".step-copy");
  if (stepButtons.length && stepCopy && pages[page]?.steps) {
    stepButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.step);
        const step = pages[page].steps[index];
        stepButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("active", active);
          item.setAttribute("aria-selected", String(active));
        });
        stepCopy.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><h3>${step.title}</h3><p>${step.text}</p>`;
      });
    });
  }

  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent("Anfrage über die Website");
      const body = encodeURIComponent(`Name: ${data.get("name")}\nE-Mail: ${data.get("email")}\nTelefon: ${data.get("phone") || "-"}\n\n${data.get("message")}`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    });
  }
}

mount();
