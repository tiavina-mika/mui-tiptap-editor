import { z } from 'zod';

import { isEmptyHtml } from '../utils/html.utils';

export const createContentSchema = (requiredMessage: string) =>
  z.object({
    content: z.string().refine((html) => !isEmptyHtml(html), requiredMessage),
  });

export type ContentInput = z.infer<ReturnType<typeof createContentSchema>>;
