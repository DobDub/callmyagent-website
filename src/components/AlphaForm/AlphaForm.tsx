import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { submitSignup } from './submit';
import styles from './AlphaForm.module.css';

interface Props {
  endpoint: string;
  accessKey: string;
}

type Status = { step: 'idle' | 'sending' | 'done' } | { step: 'failed'; message: string };

/** Without JavaScript this is a plain form post, and Web3Forms shows its own thank-you page. */
export default function AlphaForm({ endpoint, accessKey }: Props) {
  const [status, setStatus] = useState<Status>({ step: 'idle' });
  const doneRef = useRef<HTMLParagraphElement>(null);
  const sending = status.step === 'sending';

  // The form disappears on success, so move focus to what replaced it.
  useEffect(() => {
    if (status.step === 'done') doneRef.current?.focus();
  }, [status.step]);

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    setStatus({ step: 'sending' });
    const result = await submitSignup(endpoint, data);
    setStatus(result.ok ? { step: 'done' } : { step: 'failed', message: result.message });
  }

  if (status.step === 'done') {
    return (
      <p className={styles.done} ref={doneRef} tabIndex={-1} role="status">
        Thanks, you’re on the list. We’ll email you when there’s a build to try.
      </p>
    );
  }

  return (
    <form className={styles.form} action={endpoint} method="post" onSubmit={onSubmit}>
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="subject" value="CallMyAgent alpha sign-up" />
      <input type="hidden" name="from_name" value="CallMyAgent website" />
      {/* Spam trap: people never see it, and Web3Forms drops anything that ticks it. */}
      <input
        type="checkbox"
        name="botcheck"
        className={styles.trap}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label htmlFor="alpha-email">Email</label>
      <input
        id="alpha-email"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={254}
        required
      />

      <label htmlFor="alpha-use">
        What would you use it for? <span className={styles.optional}>(optional)</span>
      </label>
      <textarea id="alpha-use" name="message" rows={3} maxLength={1000} />

      <button className="button" type="submit" aria-disabled={sending}>
        {sending ? 'Sending…' : 'Join the alpha'}
      </button>
      {status.step === 'failed' && (
        <p className={styles.error} role="alert">
          {status.message}
        </p>
      )}
      <p className={styles.note}>
        We’ll only use your email to contact you about CallMyAgent. The form is delivered by{' '}
        <a href="https://web3forms.com">Web3Forms</a>.
      </p>
    </form>
  );
}
