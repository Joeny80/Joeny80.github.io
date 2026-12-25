/*
 * Direction « Atelier Système » — page d’accueil du portfolio de Berny Joseph.
 * Cette page privilégie la preuve, la lisibilité et une composition éditoriale asymétrique.
 */

import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  Database,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  ShieldCheck,
  X,
} from "lucide-react";

const heroImage = "/assets/berny-portrait.webp";
const logoImage = "/assets/berny-bj-mark.webp";
const cvFile = "/assets/CV_Berny_Joseph.pdf";

const navItems = [
  { label: "Profil", href: "#profil" },
  { label: "Expertise", href: "#expertise" },
  { label: "Opportunités", href: "#opportunites" },
  { label: "Projets", href: "#projets" },
  { label: "Expérience", href: "#experience" },
  { label: "Parcours", href: "#parcours" },
];

const skillGroups = [
  {
    index: "01",
    title: "Backend & API",
    note: "Construire des services lisibles et fiables.",
    icon: Code2,
    skills: ["Java", "Spring Boot", "Jersey (JAX-RS)", "JPA / Hibernate", "API RESTful", "Python / Flask", "TypeScript / tRPC"],
  },
  {
    index: "02",
    title: "Données & sécurité",
    note: "Structurer, persister et protéger l’information.",
    icon: Database,
    skills: ["SQL / MySQL / SQLite", "JWT", "OAuth 2.0", "Spring Security", "Sérialisation Java"],
  },
  {
    index: "03",
    title: "Méthodes & outils",
    note: "Travailler avec méthode, seul ou en équipe.",
    icon: Layers3,
    skills: ["Git / GitHub", "Linux / Unix", "Agile / Scrum", "Tests unitaires", "Patrons de conception", "React"],
  },
];

const projects = [
  {
    number: "01",
    year: "2026",
    type: "Projet client · NUMÉRIARC",
    title: "CRSCAAO — Centre de recherche sociale",
    description:
      "Application web full-stack pour un centre de recherche sociale, d'appui académique et organisationnel : authentification multi-comptes, contenu trilingue et prise de rendez-vous en ligne.",
    image: "/assets/berny-crscaao.webp",
    tags: ["Python", "Flask", "Flask-Login", "Flask-Babel"],
    highlights: ["Authentification et back-office admin", "Interface FR / EN / HT", "Prise de rendez-vous et suite de tests pytest"],
    href: "https://crscaao.com",
  },
  {
    number: "02",
    year: "2026",
    type: "Projet personnel · NUMÉRIARC",
    title: "NUMÉRIARC — Boutique et services",
    description:
      "Mon entreprise en ligne : boutique d’e-books, panier, paiement Stripe, demandes de consultation et de réparation, et administration pour suivre les commandes et modifier les textes du site.",
    image: "/assets/berny-numeriarc-flask.webp",
    tags: ["Python", "Flask", "SQLite", "Stripe"],
    highlights: ["Accès numériques par lien protégé", "Interface FR / EN / HT et protection CSRF", "Tests automatisés pytest"],
    href: "https://numeriarc.com",
  },
  {
    number: "03",
    year: "2026",
    type: "Projet personnel · NUMÉRIARC",
    title: "NUMÉRIARC Content Hub",
    description:
      "Plateforme de gestion éditoriale pour Facebook et YouTube : calendrier, éditeur de contenu, médiathèque et file de validation manuelle avant toute publication.",
    image: "/assets/berny-content-hub.webp",
    tags: ["TypeScript", "React", "tRPC", "MySQL"],
    highlights: ["Connexions OAuth Facebook et YouTube", "Médiathèque S3 et suggestions IA", "Tests automatisés Vitest"],
  },
  {
    number: "04",
    year: "2026",
    type: "Projet personnel · NUMÉRIARC",
    title: "Ancrage Spirituel",
    description:
      "Studio de contenu quotidien pour une page Facebook et une chaîne YouTube : texte et visuels générés chaque jour, Short vertical avec voix et musique, puis relecture humaine avant publication.",
    image: "/assets/berny-ancrage.webp",
    tags: ["TypeScript", "React", "tRPC", "FFmpeg"],
    highlights: ["Validation manuelle obligatoire", "Génération planifiée à 08:00 UTC", "Publication Facebook / YouTube via OAuth"],
  },
  {
    number: "05",
    year: "2026",
    type: "Projet client",
    title: "Rapports ARAD",
    description:
      "Deux outils web autonomes pour produire le rapport budgétaire et le rapport social d’un organisme : saisie guidée, aperçu en direct, pièces jointes et export PDF.",
    image: "/assets/berny-arad.webp",
    tags: ["HTML", "CSS", "JavaScript", "localStorage"],
    highlights: ["Aperçu du rapport en direct", "Sauvegarde locale et restauration", "Impression et export PDF"],
  },
  {
    number: "06",
    year: "2026",
    type: "Projet universitaire · équipe de 3",
    title: "API REST Inscriptions",
    description:
      "API REST qui expose l’application de gestion des inscriptions universitaires : CRUD sur six ressources, calcul de facturation et gestion d’erreurs JSON uniforme.",
    image: "/assets/berny-api-inscriptions.webp",
    tags: ["Java", "Jersey", "Grizzly", "JUnit"],
    highlights: ["Six patrons de conception conservés", "Injection de dépendances HK2", "Une classe de test par fonctionnalité"],
  },
  {
    number: "07",
    year: "2026",
    type: "Projet universitaire · équipe de 5",
    title: "Dossier médical centralisé",
    description:
      "Application de bureau pour consulter le dossier d’un patient par code RAMQ : connexion du médecin, historique médical, visites et journal d’audit.",
    image: "/assets/berny-bvach.webp",
    tags: ["Java", "JavaFX", "SQLite", "Maven"],
    highlights: ["Architecture MVC avec DAO et Builder", "Conduite de projet Agile", "Tests JUnit 5"],
  },
  {
    number: "08",
    year: "2025",
    type: "Projet personnel",
    title: "Task Manager API",
    description:
      "Une API RESTful pensée en architecture en couches pour gérer des tâches de manière claire, sécurisée et extensible.",
    image: "/assets/berny-task-manager.webp",
    tags: ["Java", "Spring Boot", "JWT", "MySQL"],
    highlights: ["Controller → Service → Repository", "Authentification JWT", "JPA / Hibernate"],
  },
  {
    number: "09",
    year: "2024",
    type: "Projet universitaire · équipe de 3",
    title: "Application Bibliothèque",
    description:
      "Une application console Java pour gérer les emprunts et les retours, avec persistance par sérialisation et collections adaptées.",
    image: "/assets/berny-library.webp",
    tags: ["Java", "Collections", "Sérialisation", "Scrum"],
    highlights: ["Modèle de données structuré", "HashMap pour les accès", "Travail en équipe"],
  },
  {
    number: "10",
    year: "2026",
    type: "Projet universitaire · équipe de 5",
    title: "Hygeia Training Center",
    description:
      "Une application web de gestion pour un centre de conditionnement physique, développée avec une architecture en couches et livrée en plusieurs sprints.",
    image: "/assets/berny-hygeia.webp",
    tags: ["Python", "Flask", "SQLite", "Agile / Scrum"],
    highlights: ["Models → Repositories → Services → Views", "Documentation OpsCon / ConOps", "Équipe de 5"],
  },
  {
    number: "11",
    year: "2023",
    type: "Projet personnel",
    title: "Portfolio personnel",
    description:
      "Un site responsive conçu pour présenter mon parcours et mes projets, hébergé sur GitHub Pages avec une interface sur mesure.",
    image: "/assets/berny-portfolio-build.webp",
    tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    highlights: ["Responsive design", "Animations CSS", "Déploiement statique"],
  },
];

const businessSkills = ["Gestion informatisée des entreprises", "Gestion de contenu numérique", "Communications internes et externes", "Organisation et coordination", "Gestion de projet — parcours académique", "Notions SAP — deux cours à l’UQAM"];
const languages = ["Créole · langue maternelle", "Français · courant", "Anglais · débutant, en progrès"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("profil");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55%", threshold: [0.1, 0.35, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="Berny Joseph, revenir en haut">
          <span className="brand-mark-frame">
            <img src={logoImage} alt="" className="brand-mark" />
          </span>
          <span className="brand-name">Berny Joseph</span>
        </a>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        <nav id="main-navigation" className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={activeSection === item.href.slice(1) ? "is-active" : ""}
            >
              <span className="nav-index">0{index + 1}</span>
              {item.label}
            </a>
          ))}
          <a className="nav-contact" href="mailto:josephberny4@gmail.com" onClick={closeMenu}>
            Contact <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-rail" aria-hidden="true">
            <span className="rail-monogram">BJ</span>
            <span className="rail-line" />
            <span className="rail-caption">MTL · QC</span>
          </div>

          <div className="hero-copy">
            <div className="eyebrow reveal-on-load">
              <span className="status-dot" />
              DISPONIBLE POUR UN STAGE OU UN EMPLOI
            </div>
            <p className="hero-kicker reveal-on-load">Informatique · Génie logiciel · Gestion de projet</p>
            <h1 id="hero-title" className="hero-title reveal-on-load">
              Je construis des systèmes
              <em> qui restent lisibles.</em>
            </h1>
            <p className="hero-intro reveal-on-load">
              Berny Joseph, à ma dernière session en informatique et génie logiciel à l’UQAM, à Montréal. Je relie informatique, génie logiciel et gestion pour transformer des besoins concrets en solutions structurées, utiles et fiables.
            </p>
            <div className="hero-actions reveal-on-load">
              <a className="button button-primary" href="#projets">
                Voir les projets <ArrowDownRight size={17} />
              </a>
              <a className="text-link" href="mailto:josephberny4@gmail.com">
                Parlons de votre besoin <ArrowUpRight size={16} />
              </a>
              <a className="text-link cv-link" href={cvFile} download="CV_Berny_Joseph.pdf">
                Télécharger le CV <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="hero-meta reveal-on-load">
              <span><MapPin size={14} /> Montréal, QC</span>
              <span className="meta-separator" />
              <span>UQAM · Génie logiciel</span>
            </div>
          </div>

          <div className="hero-visual reveal-on-load">
            <div className="hero-image-wrap">
              <img src={heroImage} alt="Portrait de Berny Joseph" width="900" height="978" />
            </div>
            <div className="visual-caption">
              <span className="mono-label">SPÉCIALITÉS</span>
              <span>Architecture · API · Données</span>
            </div>
          </div>
        </section>

        <section id="profil" className="content-section profile-section" aria-labelledby="profile-title">
          <div className="section-heading">
            <span className="section-number">01 /</span>
            <span className="section-name">Profil</span>
          </div>
          <div className="profile-layout">
            <div>
              <p className="section-kicker">À propos de ma manière de construire</p>
              <h2 id="profile-title" className="display-heading">La technique, avec une vision d’ensemble.</h2>
            </div>
            <div className="profile-copy">
              <p>
                Je suis à ma dernière session du baccalauréat en informatique et génie logiciel à l’Université du Québec à Montréal. Mon approche commence par comprendre le problème, puis par rendre chaque décision technique lisible, testable et évolutive.
              </p>
              <p>
                Je suis également titulaire d’une licence en gestion informatisée des entreprises obtenue à l’École Supérieure d’Infotronique d’Haïti. J’ai aussi entrepris des études en sciences du développement, spécialité gestion de projet, que je n’ai pas finalisées. Ces expériences me donnent une double perspective — système et organisation — pour garder le besoin réel au centre de chaque solution.
              </p>
              <div className="profile-footer">
                <div className="language-block">
                  <span className="mono-label">LANGUES</span>
                  <div className="language-list">
                    {languages.map((language) => <span key={language}>{language}</span>)}
                  </div>
                </div>
                <div className="profile-status">
                  <ShieldCheck size={17} />
                  <span>Rigueur · curiosité · fiabilité</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="content-section expertise-section" aria-labelledby="expertise-title">
          <div className="section-heading light-heading">
            <span className="section-number">02 /</span>
            <span className="section-name">Expertise</span>
          </div>
          <div className="expertise-intro">
            <div>
              <p className="section-kicker amber-kicker">Stack actuelle</p>
              <h2 id="expertise-title" className="display-heading light-heading-text">Les fondations avant les effets.</h2>
            </div>
            <p className="expertise-note">Une base technique en construction constante, guidée par des projets concrets et l’envie de comprendre ce qui se passe sous la surface.</p>
          </div>
          <div className="skill-domain-label"><span className="domain-rule" /> GÉNIE LOGICIEL · COMPÉTENCES TECHNIQUES</div>
          <div className="skill-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article key={group.index} className="skill-panel">
                  <div className="skill-panel-top">
                    <span className="panel-index">{group.index}</span>
                    <Icon size={21} strokeWidth={1.5} />
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.note}</p>
                  <ul>
                    {group.skills.map((skill) => <li key={skill}><Check size={14} />{skill}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
          <div className="soft-skills-strip">
            <span className="mono-label">AUSSI DANS MA BOÎTE À OUTILS</span>
            <span>Esprit d’équipe</span><i />
            <span>Adaptabilité</span><i />
            <span>Résolution de problèmes</span><i />
            <span>Autonomie</span>
          </div>
          <div className="business-skill-domain">
            <div className="skill-domain-label"><span className="domain-rule" /> GESTION D’ENTREPRISE · COMPÉTENCES TRANSVERSALES</div>
            <div className="business-skill-grid">
              {businessSkills.map((skill) => <span key={skill}><Check size={14} />{skill}</span>)}
            </div>
          </div>
        </section>

        <section id="opportunites" className="content-section opportunities-section" aria-labelledby="opportunities-title">
          <div className="section-heading">
            <span className="section-number">03 /</span>
            <span className="section-name">Postes recherchés</span>
          </div>
          <div className="opportunities-layout">
            <div>
              <p className="section-kicker amber-kicker">Prochaine étape</p>
              <h2 id="opportunities-title" className="display-heading light-heading-text">Des rôles où la technique rencontre le terrain.</h2>
            </div>
            <div className="opportunities-copy">
              <p>Je souhaite rejoindre une équipe où je peux contribuer, apprendre rapidement et mobiliser mes compétences techniques, analytiques et organisationnelles.</p>
              <div className="role-list">
                <a href="mailto:josephberny4@gmail.com?subject=Opportunité%20développeur" className="role-card"><span className="role-number">01</span><span><strong>Développeur logiciel</strong><small>Backend · Java · API · qualité</small></span><ArrowUpRight size={17} /></a>
                <a href="mailto:josephberny4@gmail.com?subject=Opportunité%20analyste" className="role-card"><span className="role-number">02</span><span><strong>Analyste informatique</strong><small>Processus · besoins · solutions</small></span><ArrowUpRight size={17} /></a>
                <a href="mailto:josephberny4@gmail.com?subject=Opportunité%20gestion%20de%20projet" className="role-card"><span className="role-number">03</span><span><strong>Gestionnaire de projet junior</strong><small>Coordination · planification · suivi</small></span><ArrowUpRight size={17} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="projets" className="content-section projects-section" aria-labelledby="projects-title">
          <div className="section-heading">
            <span className="section-number">04 /</span>
            <span className="section-name">Projets sélectionnés</span>
          </div>
          <div className="projects-heading-row">
            <h2 id="projects-title" className="display-heading">Du besoin au build.</h2>
            <p>Des projets qui montrent ma façon de penser : clarifier, structurer, livrer.</p>
          </div>
          <div className="projects-list">
            {projects.map((project) => (
              <article key={project.number} className="project-row">
                <div className="project-number">{project.number}</div>
                <div className="project-visual">
                  <img src={project.image} alt={`Visuel du projet ${project.title}`} />
                  <span className="project-type">{project.type}</span>
                </div>
                <div className="project-details">
                  <div className="project-meta"><span>{project.year}</span><span className="meta-rule" /><span>BUILD_{project.number}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-highlights">
                    {project.highlights.map((highlight) => <span key={highlight}><Check size={13} />{highlight}</span>)}
                  </div>
                  <div className="project-bottom-row">
                    <div className="project-tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    {project.href && (
                      <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                        Voir le projet <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="content-section experience-section" aria-labelledby="experience-title">
          <div className="section-heading">
            <span className="section-number">05 /</span>
            <span className="section-name">Expérience & bénévolat</span>
          </div>
          <div className="experience-layout">
            <div>
              <p className="section-kicker">Contribuer au-delà du code</p>
              <h2 id="experience-title" className="display-heading">Des systèmes, mais aussi des liens.</h2>
              <p className="experience-note">Mon parcours inclut des responsabilités web, communicationnelles et techniques qui renforcent ma capacité à comprendre les utilisateurs, coordonner l’information et soutenir une équipe.</p>
            </div>
            <div className="experience-list">
              <article className="experience-item">
                <div className="experience-date">2021 →</div>
                <div><h3>Responsable Web & Communications</h3><p className="experience-org">Bénévole · Association Rive-Artibonitienne pour le Développement (ARAD)</p><p>Gestion et mise à jour du site web et de la page Facebook, création de contenu numérique, traitement des demandes et soutien aux communications internes et externes.</p><div className="experience-tags"><span>Web</span><span>Contenu</span><span>Communication</span></div></div>
              </article>
              <article className="experience-item">
                <div className="experience-date">2024 — 25</div>
                <div><h3>Support audiovisuel</h3><p className="experience-org">Bénévole · Église Baptiste Smyrne</p><p>Soutien technique pour les équipements audiovisuels et participation au bon déroulement des activités.</p><div className="experience-tags"><span>Support technique</span><span>Coordination</span></div></div>
              </article>
            </div>
          </div>
        </section>

        <section id="parcours" className="content-section path-section" aria-labelledby="path-title">
          <div className="section-heading">
            <span className="section-number">06 /</span>
            <span className="section-name">Parcours</span>
          </div>
          <div className="path-layout">
            <div>
              <p className="section-kicker">Un parcours entre technologie et organisation</p>
              <h2 id="path-title" className="display-heading">Un parcours entre informatique, gestion et ingénierie.</h2>
              <p className="path-note">Je cherche aujourd’hui des occasions de contribuer au sein d’équipes exigeantes, dans des rôles qui valorisent à la fois la compréhension technique, l’organisation et la gestion de projet.</p>
              <a className="text-link dark-link" href="mailto:josephberny4@gmail.com">Échanger sur une opportunité <ArrowUpRight size={16} /></a>
            </div>
            <div className="timeline">
              <div className="timeline-item current">
                <span className="timeline-date">2022 →</span>
                <div className="timeline-marker"><GraduationCap size={16} /></div>
                <div><h3>Baccalauréat en informatique et génie logiciel</h3><p>Université du Québec à Montréal · UQAM</p></div>
              </div>
              <div className="timeline-item">
                <span className="timeline-date">2005 — 08</span>
                <div className="timeline-marker"><BriefcaseBusiness size={16} /></div>
                <div><h3>Licence en gestion informatisée des entreprises</h3><p>École Supérieure d’Infotronique d’Haïti</p></div>
              </div>
              <div className="timeline-item">
                <span className="timeline-date">NON FINALISÉ</span>
                <div className="timeline-marker"><Network size={16} /></div>
                <div><h3>Études en sciences du développement · Gestion de projet</h3><p>Organisation, planification et coordination.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div className="contact-grid-line" aria-hidden="true" />
          <div className="contact-label"><span className="section-number">07 /</span><span>Contact</span></div>
          <div className="contact-copy">
            <p className="section-kicker amber-kicker">Le prochain build peut commencer ici.</p>
            <h2 id="contact-title">Un problème concret.<br /><em>Une solution bien pensée.</em></h2>
            <p>Ouvert aux opportunités de stage, d’emploi et de collaboration en informatique et génie logiciel.</p>
            <a className="button button-primary" href="mailto:josephberny4@gmail.com">Écrire à Berny <Mail size={17} /></a>
          </div>
          <div className="contact-aside">
            <span className="mono-label">M’ÉCRIRE</span>
            <a href="mailto:josephberny4@gmail.com">josephberny4@gmail.com <ArrowUpRight size={15} /></a>
            <span className="mono-label secondary-label">RÉSEAUX</span>
            <div className="social-links">
              <a href="https://github.com/Joeny80" target="_blank" rel="noreferrer" aria-label="GitHub de Berny Joseph"><Github size={18} /> GitHub</a>
              <a href="https://linkedin.com/in/berny-joseph" target="_blank" rel="noreferrer" aria-label="LinkedIn de Berny Joseph"><Linkedin size={18} /> LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span className="footer-brand"><span className="footer-mark">BJ</span> Berny Joseph</span>
        <span>Portfolio personnel · Montréal, QC</span>
        <span className="footer-build">CONÇU AVEC SOIN <ChevronRight size={14} /></span>
      </footer>
    </div>
  );
}
