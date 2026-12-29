import highlands from '../assets/highlands.svg?raw';

export const toSvgDataUrl = (svg: string) => `data:image/svg+xml;base64,${btoa(svg.trim())}`;

const HIGHLANDS_URL = toSvgDataUrl(highlands);

/** The sample picture, with its alternative text and its legend. */
export const toImageHtml = (alt: string, legend: string) =>
  `<img src="${HIGHLANDS_URL}" alt="${alt}" title="${legend}">`;

/** A 24 px icon drawn with one line, for the `icons` prop of the editor. */
export const toLineIcon = (path: string) => ({
  src: toSvgDataUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">'
    + `<path d="${path}" fill="none" stroke="#C2185B" stroke-width="2.6" stroke-linecap="round"`
    + ' stroke-linejoin="round"/></svg>',
  ),
  size: 20,
});
