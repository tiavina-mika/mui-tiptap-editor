import { ThemeContext } from '@emotion/react';
import {
  Box, createTheme, getContrastRatio, ThemeProvider,
} from '@mui/material';
import { useState } from 'react';
import {
  expect, userEvent, waitFor, within,
} from 'storybook/test';

import type { TextEditorProps } from '../../src/types';
import type { Theme } from '@emotion/react';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';

import TextEditor from '../../src/pages/TextEditor';
import TextEditorReadOnly from '../../src/pages/TextEditorReadOnly';

const IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200"><rect width="400" height="200" fill="teal"/></svg>'
)}`;

const ControlledEditor = ({ value, ...props }: TextEditorProps) => {
  const [content, setContent] = useState(value);

  return <TextEditor {...props} value={content} onChange={setContent} />;
};

// interaction tests only: hidden from the sidebar, run by the Storybook test runner
const meta: Meta<typeof TextEditor> = {
  title: 'Tests/Rendering',
  component: TextEditor,
  tags: ['!dev'],
  render: (args) => <ControlledEditor {...args} />,
};

export default meta;

type Story = StoryObj<typeof TextEditor>;

type PlayContext = { canvasElement: HTMLElement };

// an empty theme is what emotion provides when the application has no ThemeProvider
const withoutTheme: Decorator = (renderStory) => (
  <ThemeContext.Provider value={{} as Theme}>
    {renderStory()}
  </ThemeContext.Provider>
);

const withDarkTheme: Decorator = (renderStory) => (
  <ThemeProvider theme={createTheme({ palette: { mode: 'dark' } })}>
    <Box sx={{ backgroundColor: 'background.default', color: 'text.primary' }}>
      {renderStory()}
    </Box>
  </ThemeProvider>
);

const findField = async (canvasElement: HTMLElement) => {
  await waitFor(() => expect(canvasElement.querySelector('.ProseMirror')).toBeTruthy());
  return canvasElement.querySelector<HTMLElement>('.ProseMirror')!;
};

const typeInField = async (field: HTMLElement, text: string) => {
  await userEvent.click(field.querySelector('p')!);
  await userEvent.keyboard(text);
  await waitFor(() => expect(field).toHaveTextContent(text));
};

const expectFieldSpacing = async (field: HTMLElement) => {
  await waitFor(() => expect(field).toHaveStyle({ paddingLeft: '16px', minHeight: '180px' }));
};

export const KeepsSpacingWhileTyping: Story = {
  args: { value: '<p>Hello</p>' },
  play: async ({ canvasElement }: PlayContext) => {
    const field = await findField(canvasElement);

    await expectFieldSpacing(field);
    await typeInField(field, 'typed');
    await expectFieldSpacing(field);
  },
};

export const KeepsSpacingWithTableOfContents: Story = {
  args: { value: '<h2>Title</h2><p>Hello</p>', disableTableOfContents: false },
  play: async ({ canvasElement }: PlayContext) => {
    const field = await findField(canvasElement);

    await within(canvasElement).findByRole('link', { name: 'Title' });
    await expectFieldSpacing(field);
    await typeInField(field, 'typed');
    await expectFieldSpacing(field);
  },
};

export const KeepsConsumerEditorProps: Story = {
  args: {
    value: '<p>Hello</p>',
    editorProps: { attributes: { class: 'my-field', spellcheck: 'false' } },
  },
  play: async ({ canvasElement }: PlayContext) => {
    const field = await findField(canvasElement);

    await typeInField(field, 'typed');
    await expectFieldSpacing(field);
    await expect(field).toHaveClass('my-field');
    await expect(field).toHaveAttribute('spellcheck', 'false');
  },
};

export const SwitchesBetweenEditorAndPreview: Story = {
  args: { value: '<p>Hello</p>' },
  play: async ({ canvasElement }: PlayContext) => {
    const canvas = within(canvasElement);

    await typeInField(await findField(canvasElement), 'typed');
    await userEvent.click(canvas.getByTestId('preview-tab'));
    await waitFor(async () => {
      const preview = await findField(canvasElement);

      await expect(preview).toHaveAttribute('contenteditable', 'false');
      await expect(preview).toHaveStyle({ paddingLeft: '0px' });
    });

    await userEvent.click(canvas.getByTestId('editor-tab'));
    const field = await findField(canvasElement);

    await waitFor(() => expect(field).toHaveAttribute('contenteditable', 'true'));
    await expectFieldSpacing(field);
  },
};

export const RendersWithoutThemeProvider: Story = {
  args: { value: '<p>Hello</p>', label: 'Content' },
  decorators: [withoutTheme],
  play: async ({ canvasElement }: PlayContext) => {
    await expectFieldSpacing(await findField(canvasElement));
    await expect(within(canvasElement).getByTestId('bold')).toBeVisible();
  },
};

export const RendersReadOnlyWithoutThemeProvider: Story = {
  args: { value: `<p>Hello</p><img src="${IMAGE}" alt="A teal rectangle" title="The caption of the image">` },
  render: ({ value }: TextEditorProps) => <TextEditorReadOnly value={value} />,
  decorators: [withoutTheme],
  play: async ({ canvasElement }: PlayContext) => {
    const field = await findField(canvasElement);

    await waitFor(() => expect(canvasElement.querySelector('figcaption')).toBeVisible());
    await expect(field).toHaveAttribute('contenteditable', 'false');
    await expect(canvasElement.querySelector('.tiptap-legend-text')).toBeNull();
  },
};

export const ReadableTableOfContentsInDarkMode: Story = {
  args: { value: '<h2>First</h2><h2>Second</h2><p>Hello</p>', disableTableOfContents: false },
  decorators: [withDarkTheme],
  play: async ({ canvasElement }: PlayContext) => {
    const links = await within(canvasElement).findAllByRole('link');

    await expect(links).toHaveLength(2);
    links.forEach((link) => {
      expect(getContrastRatio(getComputedStyle(link).color, '#121212')).toBeGreaterThan(4.5);
    });
  },
};

export const ShowsTheWholeImageCaption: Story = {
  args: { value: `<img src="${IMAGE}" alt="A teal rectangle" title="The caption of the image"><p>Hello</p>` },
  play: async ({ canvasElement }: PlayContext) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('.tiptap-legend-text')).toHaveLength(2));
    const image = canvasElement.querySelector('figure img')!;

    await waitFor(() => expect(image.getBoundingClientRect().height).toBe(200));
    const caption = canvasElement.querySelector('figcaption')!.getBoundingClientRect();

    canvasElement.querySelectorAll('.tiptap-legend-text').forEach((element: Element) => {
      const box = element.getBoundingClientRect();

      expect(box.bottom <= caption.top || box.top >= caption.bottom).toBe(true);
    });
  },
};

export const HighlightsTheCurrentAlignment: Story = {
  args: { value: '<p>Hello</p>' },
  play: async ({ canvasElement }: PlayContext) => {
    const canvas = within(canvasElement);
    const button = () => canvas.getByRole('button', { name: 'Center align' });

    await findField(canvasElement);
    const idle = getComputedStyle(button()).backgroundColor;

    await userEvent.click(button());
    // the pointer would otherwise keep the hover color on the button
    await userEvent.unhover(button());
    await waitFor(() => expect(getComputedStyle(button()).backgroundColor).not.toBe(idle));
  },
};

export const TranslatesTheBubbleMenu: Story = {
  args: { value: '<p>Hello</p>', labels: { headings: { normalText: 'Texte normal' } }, toolbar: [] },
  play: async ({ canvasElement }: PlayContext) => {
    const field = await findField(canvasElement);

    await userEvent.tripleClick(field.querySelector('p')!);
    await waitFor(() => expect(within(document.body).getByText('Texte normal')).toBeVisible());
  },
};

export const KeepsCustomIconsWithoutSizeSmall: Story = {
  args: { value: '<p>Hello</p>', toolbar: ['bold'], icons: { bold: { src: IMAGE } } },
  play: async ({ canvasElement }: PlayContext) => {
    const button = await within(canvasElement).findByRole('button', { name: 'Bold' });

    await expect(button.querySelector('img')!.getBoundingClientRect().width).toBe(18);
  },
};

export const LetsTheConsumerStyleTheToolbar: Story = {
  args: { value: '<p>Hello</p>', toolbarClassName: 'my-toolbar' },
  // before the editor, as a stylesheet of the application is
  beforeEach: () => {
    const style = document.createElement('style');

    style.textContent = '.my-toolbar { background-color: rgb(1, 2, 3); margin: 0; }';
    document.head.prepend(style);
    return () => style.remove();
  },
  play: async ({ canvasElement }: PlayContext) => {
    await findField(canvasElement);
    await expect(canvasElement.querySelector('.my-toolbar')).toHaveStyle({
      backgroundColor: 'rgb(1, 2, 3)',
      margin: '0px',
    });
  },
};

export const FollowsTheColorSchemeOfCssVariables: Story = {
  args: { value: '<p>Hello</p>' },
  decorators: [
    (renderStory: () => ReactNode) => (
      <div className="dark">
        <ThemeProvider
          defaultMode="dark"
          theme={createTheme({
            cssVariables: { colorSchemeSelector: 'class' },
            colorSchemes: { light: true, dark: true },
          })}
        >
          {renderStory()}
        </ThemeProvider>
      </div>
    ),
  ],
  play: async ({ canvasElement }: PlayContext) => {
    const button = await within(canvasElement).findByRole('button', { name: 'Bold' });

    await waitFor(() => expect(getComputedStyle(button).color).toBe('rgb(255, 255, 255)'));

    await userEvent.tripleClick((await findField(canvasElement)).querySelector('p')!);
    await waitFor(() => expect(document.querySelector('.bubble-menu')).toBeVisible());
    // the page itself is not dark here, so nothing can be inherited from it
    document.querySelectorAll('.toolbar-menu, .bubble-menu').forEach((menu) => {
      const heading = within(menu as HTMLElement).getByRole('button', { name: 'Normal text' });

      expect(getComputedStyle(heading).color).toBe('rgb(255, 255, 255)');
    });
    await expect(document.querySelector('.bubble-menu')).toHaveStyle({ backgroundColor: 'rgb(18, 18, 18)' });
  },
};

const LINES = Array.from({ length: 40 }, (_, index) => `<p>Line ${index}</p>`).join('');

export const KeepsTheTypedLineAboveTheToolbar: Story = {
  args: { value: LINES },
  decorators: [
    (renderStory: () => ReactNode) => (
      <div data-testid="scroller" style={{ height: 400, overflow: 'auto' }}>
        {renderStory()}
      </div>
    ),
  ],
  play: async ({ canvasElement }: PlayContext) => {
    const field = await findField(canvasElement);

    await waitFor(() => expect(field.querySelectorAll('p')).toHaveLength(40));
    const toolbarTop = () => canvasElement.querySelector('.toolbar-menu')!.getBoundingClientRect().top;
    const hiddenLine = [...field.querySelectorAll('p')]
      .find((line) => line.getBoundingClientRect().bottom > toolbarTop() + 10)!;
    const text = hiddenLine.textContent;

    field.focus({ preventScroll: true });
    getSelection()!.collapse(hiddenLine.firstChild, 1);
    await userEvent.keyboard('typed');
    await waitFor(() => expect(hiddenLine.textContent).not.toBe(text));
    await waitFor(() => expect(hiddenLine.getBoundingClientRect().bottom).toBeLessThanOrEqual(toolbarTop()));
  },
};

export const KeepsTheContentBelowTheToolbar: Story = {
  args: { value: `<pre><code>${'const value = 1;\n'.repeat(40)}</code></pre>`, toolbarPosition: 'top' },
  play: async ({ canvasElement }: PlayContext) => {
    const field = await findField(canvasElement);
    const copy = await waitFor(() => {
      const button = field.querySelector<HTMLElement>('.code-block-root button');

      expect(button).toBeTruthy();
      return button!;
    });
    const toolbar = canvasElement.querySelector<HTMLElement>('.toolbar-menu')!;

    // puts the copy button exactly behind the toolbar, as scrolling does
    copy.style.position = 'fixed';
    copy.style.top = `${toolbar.getBoundingClientRect().top + 4}px`;
    copy.style.left = `${toolbar.getBoundingClientRect().left + 40}px`;
    const { left, top } = copy.getBoundingClientRect();

    await expect(toolbar.contains(document.elementFromPoint(left + 5, top + 5))).toBe(true);
  },
};

export const OpensThePickerFromTheWholeButton: Story = {
  args: { value: '<p>Hello</p>', toolbar: ['color'] },
  play: async ({ canvasElement }: PlayContext) => {
    const button = await within(canvasElement).findByRole('button', { name: 'Text Color' });
    const { left, top } = button.getBoundingClientRect();
    const target = document.elementFromPoint(left + 4, top + 16);

    await expect(target?.closest('label')).toBeTruthy();
  },
};

export const WrapsTheBubbleMenuOnSmallScreens: Story = {
  args: {
    value: '<p>Hello</p>',
    bubbleMenuToolbar: [
      'heading', 'fontFamily', 'fontSize', 'lineHeight', 'bold', 'italic', 'strike', 'underline', 'color',
      'backgroundColor', 'highlight', 'align', 'bulletList', 'orderedList', 'taskList', 'link', 'image',
      'mention', 'table', 'blockquote', 'horizontalRule', 'codeBlock', 'code', 'youtube', 'history',
    ],
  },
  play: async ({ canvasElement }: PlayContext) => {
    const field = await findField(canvasElement);

    await userEvent.tripleClick(field.querySelector('p')!);
    const menu = await waitFor(() => {
      const element = document.querySelector('.bubble-menu');

      expect(element).toBeTruthy();
      return element!;
    });

    await waitFor(() => expect(menu.getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(menu.getBoundingClientRect().width).toBeLessThanOrEqual(window.innerWidth);
  },
};

export const ShowsTheHeadingUnderTheCaret: Story = {
  args: { value: '<h2>Title</h2><p>Hello</p>', withBubbleMenu: false },
  play: async ({ canvasElement }: PlayContext) => {
    const canvas = within(canvasElement);
    const field = await findField(canvasElement);

    await userEvent.click(await waitFor(() => field.querySelector('h2')!));
    await expect(await canvas.findByRole('button', { name: 'Heading 2' })).toBeVisible();

    await userEvent.click(field.querySelector('p')!);
    await expect(await canvas.findByRole('button', { name: 'Normal text' })).toBeVisible();

    // choosing the current heading again turns it back into a paragraph
    await userEvent.click(field.querySelector('h2')!);
    await userEvent.click(await canvas.findByRole('button', { name: 'Heading 2' }));
    await userEvent.click(await within(document.body).findByRole('menuitem', { name: 'Heading 2' }));
    await expect(await canvas.findByRole('button', { name: 'Normal text' })).toBeVisible();
  },
};

const withRadius = (borderRadius: number, cssVariables: boolean): Decorator => (renderStory) => (
  <ThemeProvider theme={createTheme({ cssVariables, shape: { borderRadius } })}>
    {renderStory()}
  </ThemeProvider>
);

const expectToolbarRadius = async (canvasElement: HTMLElement, borderRadius: string) => {
  await findField(canvasElement);
  const toolbar = canvasElement.querySelector('.toolbar-menu')!;

  await expect(toolbar).toHaveStyle({ borderRadius });
  toolbar.querySelectorAll('button').forEach((button) => {
    expect(button).toHaveStyle({ borderRadius });
  });
};

export const ToolbarFollowsTheRadiusOfTheTheme: Story = {
  args: { value: '<p>Hello</p>', toolbar: ['heading', 'fontSize', 'bold', 'link'] },
  decorators: [withRadius(1, false)],
  play: ({ canvasElement }: PlayContext) => expectToolbarRadius(canvasElement, '1px'),
};

export const ToolbarFollowsTheRadiusOfCssVariables: Story = {
  args: { value: '<p>Hello</p>', toolbar: ['heading', 'fontSize', 'bold', 'link'] },
  decorators: [withRadius(10, true)],
  play: ({ canvasElement }: PlayContext) => expectToolbarRadius(canvasElement, '10px'),
};

export const BubbleMenuFollowsTheRadiusOfTheTheme: Story = {
  args: { value: '<p>Hello</p>' },
  decorators: [withRadius(10, false)],
  play: async ({ canvasElement }: PlayContext) => {
    const field = await findField(canvasElement);

    await userEvent.dblClick(field.querySelector('p')!);
    await waitFor(() => expect(document.querySelector('.bubble-menu')).toBeVisible());
    await expect(document.querySelector('.bubble-menu')).toHaveStyle({ borderRadius: '10px' });
  },
};

// a color comes from the document, so it must never be able to add CSS rules to the page
export const DoesNotTurnADocumentColorIntoCssRules: Story = {
  args: {
    value: '<p><span style="color: red}body{visibility:hidden">Hello</span></p>',
    toolbar: ['color'],
    withBubbleMenu: false,
  },
  play: async ({ canvasElement }: PlayContext) => {
    const field = await findField(canvasElement);

    await userEvent.tripleClick(field.querySelector('p')!);
    await within(canvasElement).findByRole('button', { name: 'Text Color' });
    await new Promise((resolve) => setTimeout(resolve, 300));

    await expect(getComputedStyle(document.body).visibility).toBe('visible');
  },
};

const MENTIONS = ['Jane Austen', 'Jules Verne', 'James Joyce', 'Mary Shelley']
  .map((label) => ({ label, value: label }));

// the list is added to the body, outside of the editor
const openMentionList = async (canvasElement: HTMLElement) => {
  await typeInField(await findField(canvasElement), '@');

  return Promise.all(
    MENTIONS.map(({ label }) => within(document.body).findByRole('button', { name: label }))
  );
};

export const ShowsTheMentionListAboveTheToolbar: Story = {
  args: { mentions: MENTIONS },
  play: async ({ canvasElement }: PlayContext) => {
    const items = await openMentionList(canvasElement);

    await waitFor(() => items.forEach((item) => {
      const {
        x, y, width, height,
      } = item.getBoundingClientRect();

      const visibleElement = document.elementFromPoint(x + (width / 2), y + (height / 2));

      expect(item).toContainElement(visibleElement as HTMLElement);
    }));

    await expect(items[0].closest('ul')).toHaveStyle({ borderStyle: 'solid' });
    await userEvent.keyboard('{Escape}');
  },
};

export const HighlightsTheActiveMention: Story = {
  args: { mentions: MENTIONS },
  decorators: [withDarkTheme],
  play: async ({ canvasElement }: PlayContext) => {
    const [first, second] = await openMentionList(canvasElement);
    const isHighlighted = (item: HTMLElement) => getComputedStyle(item).backgroundColor !== 'rgba(0, 0, 0, 0)';

    await waitFor(() => expect([first, second].map(isHighlighted)).toEqual([true, false]));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect([first, second].map(isHighlighted)).toEqual([false, true]));
    await userEvent.keyboard('{Escape}');
  },
};
