const BAR_HEIGHT = 3;

type Props = {
  /** without a chosen color, the bar follows the text of the theme */
  color?: string | null;
};

/** bar below the icon of a color button, level with the line of the underline and highlight icons */
const ColorBar = ({ color }: Props) => (
  <span
    css={{
      position: 'absolute' as const,
      bottom: 7,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 14,
      height: BAR_HEIGHT,
      borderRadius: BAR_HEIGHT,
      pointerEvents: 'none' as const,
    }}
    // the color comes from the document: Emotion would let it add CSS rules, an inline style can not
    style={{ backgroundColor: color || 'currentColor' }}
  />
);

export default ColorBar;
