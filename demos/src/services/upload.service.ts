import { UPLOAD_TIMEOUT, UPLOAD_URL } from '../constants/upload/upload.constants';

/** Sends a picture to the API, which answers with its address. */
export const uploadFile = async (file: File) => {
  const formData = new FormData();

  formData.append('file', file);

  const response = await fetch(UPLOAD_URL, {
    method: 'POST',
    body: formData,
    signal: AbortSignal.timeout(UPLOAD_TIMEOUT),
  });

  if (!response.ok) throw new Error(`The upload failed with the status ${response.status}`);

  const data: { filename: string; location: string } = await response.json();

  return { id: data.filename, src: data.location };
};
