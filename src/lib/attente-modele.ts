/** À poser avant un outil prérendu avec un modèle par défaut : si l'adresse demande un autre modèle
 *  (?modele=citroen-ami), le bloc [data-resultat] est masqué jusqu'à l'hydratation, pour ne jamais
 *  montrer les montants du modèle par défaut. Sans JavaScript, rien n'est masqué. */
export const SCRIPT_ATTENTE_MODELE =
  "if(/[?&]modele=/.test(location.search))document.documentElement.classList.add('attente-modele')";

/** Catalogue : même principe quand l'adresse (?q=, ?prix=) ou la session porte des filtres ; la liste
 *  prérendue complète est masquée jusqu'à leur application (ModelesFiltres retire la classe). */
export const SCRIPT_ATTENTE_FILTRES =
  "try{if(/[?&](q|prix)=/.test(location.search)||sessionStorage.getItem('gve-filtres-catalogue'))document.documentElement.classList.add('attente-filtres')}catch(e){}";
