import type { Meta, StoryObj } from '@storybook/react-vite';

import TextEditor from '../../src/pages/TextEditor';
import { toolbarOptions } from '../utils.storybook';

const meta: Meta<typeof TextEditor> = {
  title: 'Toolbar/Toolbar',
  component: TextEditor,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
};

export default meta;


export const SelectedToolbar: StoryObj<typeof TextEditor> = {
  args: {
    placeholder: 'Start typing here...',
    toolbar: ['bold', 'italic', 'underline'],
  },
  argTypes: {
    toolbar: {
      control: { type: 'check' },
      options: toolbarOptions,
    },
  },
};

export const TextStyles: StoryObj<typeof TextEditor> = {
  args: {
    placeholder: 'Start typing here...',
    toolbar: [
      'heading', 'fontFamily', 'fontSize', 'lineHeight', 'bold', 'color', 'backgroundColor', 'horizontalRule',
    ],
  },
  argTypes: {
    toolbar: {
      control: { type: 'check' },
      options: toolbarOptions,
    },
  },
};

export const HighlightAndTaskList: StoryObj<typeof TextEditor> = {
  args: {
    value: `
      <p>Some <mark>highlighted</mark> text</p>
      <ul data-type="taskList">
        <li data-type="taskItem" data-checked="true"><p>Done</p></li>
        <li data-type="taskItem" data-checked="false"><p>To do</p></li>
      </ul>
    `,
    toolbar: ['bold', 'highlight', 'bulletList', 'orderedList', 'taskList'],
  },
  argTypes: {
    toolbar: {
      control: { type: 'check' },
      options: toolbarOptions,
    },
  },
};

export const ToolbarPosition: StoryObj<typeof TextEditor> = {
  args: {
    placeholder: 'Start typing here...',
    toolbarPosition: 'bottom',
  },
  argTypes: {
    toolbarPosition: {
      control: { type: 'select' },
      options: ['top', 'bottom'],
    },
  },
};
