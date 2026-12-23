export type SubmitResult = { ok: true } | { ok: false; message: string };

const TIMEOUT_MS = 15_000;

/** Post a sign-up to Web3Forms, which emails it to the project's owner. Never throws. */
export async function submitSignup(
  endpoint: string,
  data: FormData,
  fetcher: typeof fetch = fetch,
): Promise<SubmitResult> {
  try {
    const response = await fetcher(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(data)),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const body = (await response.json().catch(() => null)) as { success?: boolean } | null;
    if (response.ok && body?.success) return { ok: true };
    if (response.status === 429) {
      return { ok: false, message: 'Too many sign-ups right now. Please try again later.' };
    }
    return { ok: false, message: 'That didn’t go through. Please try again in a minute.' };
  } catch {
    return {
      ok: false,
      message: 'Couldn’t reach the sign-up service. Check your connection and try again.',
    };
  }
}
