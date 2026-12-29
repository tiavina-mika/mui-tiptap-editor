/** The parts of the editor that take a class: `root` is styled by `rootClassName`, and so on. */
export const SLOTS = [
  'root', 'input', 'toolbar', 'tabs', 'tab', 'label', 'error', 'tableOfContents',
] as const;

type AnatomyPart = {
  selector: string;
  name: string;
  /** if true, the name sits below the part instead of above it */
  isNameBelow?: boolean;
  /** space left around the part, so that its outline does not cover those it contains */
  offset?: number;
};

/** Which prop styles or displays which part. */
export const ANATOMY_PARTS: AnatomyPart[] = [
  { selector: '.at-root', name: 'rootClassName', isNameBelow: true, offset: 7 },
  { selector: '.at-label', name: 'labelClassName' },
  { selector: '.at-tabs', name: 'tabsClassName · tabClassName' },
  { selector: '.at-input', name: 'inputClassName' },
  { selector: '.at-toolbar', name: 'toolbarClassName', isNameBelow: true },
  { selector: '.at-error', name: 'errorClassName' },
  { selector: '.at-tableOfContents', name: 'tableOfContentsClassName' },
  { selector: '[data-testid=character-count]', name: 'withCharacterCount' },
  {
    selector: '.at-root .MuiFormHelperText-root:not(.at-error,[data-testid])',
    name: 'helperText',
  },
];
