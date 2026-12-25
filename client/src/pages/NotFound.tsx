/*
 * Direction « Atelier Système » — page d’erreur 404, cohérente avec le reste du site.
 */
import { ArrowUpRight, Compass } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="site-shell not-found-shell">
      <div className="ambient ambient-one" />
      <div className="not-found-content">
        <span className="mono-label">ERREUR_404</span>
        <Compass size={40} strokeWidth={1.5} className="not-found-icon" />
        <h1 className="display-heading">Cette page n’existe pas.</h1>
        <p>
          L’adresse demandée est introuvable. Elle a peut-être été déplacée ou n’a jamais existé.
        </p>
        <button
          type="button"
          className="button button-primary"
          onClick={() => setLocation("/")}
        >
          Retour à l’accueil <ArrowUpRight size={17} />
        </button>
      </div>
    </div>
  );
}
