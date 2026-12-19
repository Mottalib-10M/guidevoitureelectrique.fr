/** Mesure d'usage : UN événement « simulation_terminee » par page vue et par outil, envoyé à la première
 *  vraie action du visiteur (jamais au chargement ni pour les valeurs par défaut). Seul le nom de l'outil
 *  part : aucune saisie, aucun montant, aucun modèle. Sans gtag (bloqueur), il ne se passe rien. */
const envoyes = new Set<string>();

export function reussite(outil: string) {
  if (typeof window === "undefined" || envoyes.has(outil)) return;
  envoyes.add(outil);
  (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "simulation_terminee", { outil });
}

/** À poser sur le conteneur du formulaire : toute modification d'un champ ou clic sur un bouton compte. */
export const suivi = (outil: string) => ({
  onChange: () => reussite(outil),
  onClick: (e: { target: EventTarget }) => {
    if ((e.target as HTMLElement).closest?.("button")) reussite(outil);
  },
});
