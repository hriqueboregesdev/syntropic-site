/**
 * Geometria da interface no "mundo" das cenas 02–04 (px), medida na prévia quadro a quadro.
 * A interface usa font-size 30 px: tudo em em escala a partir daí.
 */
const fs = 30;
const sidebar = 18.5 * fs; // 555
const mainWidth = 1080;
const colWidth = 930;
const colLeftInMain = (mainWidth - colWidth) / 2; // 75
const colLeft = sidebar + colLeftInMain; // 630 (mundo)

export const WORLD = {
  fs,
  width: sidebar + mainWidth,
  height: 1920,
  sidebar,
  /** posições dentro de <main> (relativas à área principal) */
  colLeft: colLeftInMain,
  colWidth,
  colCenter: colLeft + colWidth / 2,
  heroTop: 430,
  composerTop: 840,
  suggestTop: 1130,
  /** alvos do ponteiro (mundo) */
  modelBtn: { x: 1095, y: 1022 },
  proItem: { x: 1250, y: 550 },
  sendBtn: { x: 1495, y: 1022 },
};
