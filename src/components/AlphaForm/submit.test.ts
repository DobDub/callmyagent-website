import { submitSignup } from './submit';

const data = () => {
  const form = new FormData();
  form.set('email', 'ana@example.com');
  return form;
};
const reply = (status: number, body: string) =>
  vi.fn<typeof fetch>().mockResolvedValue(new Response(body, { status }));

describe('submitSignup', () => {
  it('posts the fields as JSON', async () => {
    const fetcher = reply(200, '{"success":true}');
    expect(await submitSignup('https://example.com', data(), fetcher)).toEqual({ ok: true });
    expect(JSON.parse(fetcher.mock.calls[0]![1]!.body as string)).toEqual({
      email: 'ana@example.com',
    });
  });

  it.each([
    ['a refusal', 400, '{"success":false}'],
    ['a 200 that is not a success', 200, '{"success":false}'],
    ['a reply that is not JSON', 502, '<html>'],
    ['a rate limit', 429, '{}'],
  ])('reports %s', async (_name, status, body) => {
    expect(await submitSignup('https://example.com', data(), reply(status, body))).toMatchObject({
      ok: false,
    });
  });

  it('reports a network failure', async () => {
    const fetcher = vi.fn<typeof fetch>().mockRejectedValue(new TypeError('offline'));
    expect(await submitSignup('https://example.com', data(), fetcher)).toMatchObject({ ok: false });
  });
});
