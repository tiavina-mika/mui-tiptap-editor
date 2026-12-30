import type { ITextEditorOption } from '../types/text-editor';

type MentionAttributes = {
  id: string | null;
  label: string | null;
};

type SavedMentionAttributes = {
  id?: string | ITextEditorOption | null;
  label?: string | null;
};

// what `data-id` contains in the contents saved when the whole option was used as id
const LOST_ID = '[object Object]';

/**
 * Id and label of a mention, including the ones of the JSON contents saved when the whole option
 * was used as id
 */
export const getMentionAttributes = ({ id, label }: SavedMentionAttributes): MentionAttributes => {
  if (id && typeof id === 'object') return { id: id.value, label: id.label };

  return { id: id ?? null, label: label ?? null };
};

/**
 * Id of a mention read from its link. When it was lost, it is still the end of the url
 * @example <a data-id="[object Object]" href="/users/id1" class="mention">Jane Austen</a>
 */
export const parseMentionId = (element: HTMLElement): string | null => {
  const id = element.getAttribute('data-id');

  if (id && id !== LOST_ID) return id;

  return element.getAttribute('href')?.split('/').pop() || null;
};
