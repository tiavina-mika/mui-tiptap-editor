const toChannels = (color: string) =>
  [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16));

/** Mixes two `#rrggbb` colors, `ratio` being the share of the first one. */
export const mixColors = (color: string, other: string, ratio: number) => {
  const others = toChannels(other);
  const mixed = toChannels(color).map((channel, index) =>
    Math.round(channel * ratio + others[index] * (1 - ratio)).toString(16).padStart(2, '0'));

  return `#${mixed.join('')}`;
};
