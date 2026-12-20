import { useEffect, useSyncExternalStore } from "react";

const rien = () => () => {};

/** Paramètre de l'adresse (?modele=…), lu sans setState dans un effet : null au prérendu et à
 *  l'hydratation, la vraie valeur juste après (React relit la source côté client). */
export function useParamUrl(nom: string): string | null {
  // Le résultat prérendu (modèle par défaut) reste masqué tant que le modèle de l'adresse n'est pas appliqué :
  // voir attente-modele.ts. L'effet passe après le rendu qui lit la vraie adresse.
  useEffect(() => document.documentElement.classList.remove("attente-modele"), []);
  return useSyncExternalStore(
    rien,
    () => new URLSearchParams(window.location.search).get(nom),
    () => null,
  );
}
