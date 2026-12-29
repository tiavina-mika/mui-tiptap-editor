import type { EditorSettings } from '../types/demo.type';

type UploadFileOptions = EditorSettings['uploadFileOptions'];

/** When the upload fails, the picture stays in the text: the editor does so without an answer. */
export const withUploadFallback = (
  options: UploadFileOptions,
  onError: () => void,
): UploadFileOptions => {
  const uploadFile = options?.uploadFile;

  if (!uploadFile) return options;

  return {
    ...options,
    uploadFile: async (file: File) => {
      try {
        return await uploadFile(file);
      } catch {
        onError();

        return undefined;
      }
    },
  };
};
