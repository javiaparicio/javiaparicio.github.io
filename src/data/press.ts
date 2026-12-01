export type PressOutlet = {
  name: string;
  url: string;
};

/** Press mentions — display order is fixed. */
export const PRESS_OUTLETS: readonly PressOutlet[] = [
  {
    name: 'La Vanguardia',
    url: 'https://www.lavanguardia.com/cultura/20260105/11403385/soraya-romero-trauma-guerra-transmite-adn-nuevas-generaciones.html',
  },
  {
    name: 'RTVE / RNE',
    url: 'https://www.rtve.es/play/audios/las-tardes-de-rne/tardes-rne-soraya-romero-presenta-su-ultimo-libro/16707887/',
  },
  {
    name: 'Faro de Vigo',
    url: 'https://www.farodevigo.es/estela/2026/02/22/soraya-romero-periodista-y-escritora-toda-conquista-es-susceptible-de-ser-arrebatada-127075855.html',
  },
  {
    name: 'Noticias Suiza',
    url: 'https://noticiassuiza.ch/cultura/2025/11/28/entrevista-soraya-romero-hernandez-demasiado-ayer-2025/',
  },
  {
    name: 'Nueva Revolución',
    url: 'https://nuevarevolucion.es/las-heridas-del-franquismo-en-demasiado-ayer-soraya-romero-explora-la-herencia-de-los-silencios/',
  },
] as const;
