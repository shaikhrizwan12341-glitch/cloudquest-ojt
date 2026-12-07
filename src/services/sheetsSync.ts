export const APPS_SCRIPT_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbx0oOz4XYuP7zx9MDD3CoIOPRyT4zivlwzEMGhPjMoLwiBs6ff0T17GsQHpsg_Q-ZXY/exec';

export interface SheetResultPayload {
  studentName: string;
  moduleNumber: number;
  moduleTitle: string;
  correct: number;
  total: number;
  percentage: number;
}

export async function recordResultToGoogleSheets(
  payload: SheetResultPayload
): Promise<{ ok: boolean }> {
  try {
    await fetch(APPS_SCRIPT_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain',
      },
      body: JSON.stringify(payload),
    });
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
