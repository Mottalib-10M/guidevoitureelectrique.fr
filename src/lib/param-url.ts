import { useSyncExternalStore } from "react";

const rien = () => () => {};

/** Paramètre de l'adresse (?modele=…), lu sans setState dans un effet : null au prérendu et à
 *  l'hydratation, la vraie valeur juste après (React relit la source côté client). */
export function useParamUrl(nom: string): string | null {
  return useSyncExternalStore(
    rien,
    () => new URLSearchParams(window.location.search).get(nom),
    () => null,
  );
}
