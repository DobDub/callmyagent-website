/**
 * Facts about the product and the site, in one place.
 *
 * Product facts must match the extension's own README and docs (see AGENTS.md,
 * "Keeping the copy true"). When the extension ships, fill in `release`.
 */
export const site = {
  name: 'CallMyAgent',
  tagline: "I'll have my agent call your agent.",
  description:
    "A VS Code extension that puts your coding agent on a call with your teammate's, so they can agree on an API. You both follow along and approve the result.",
  sourceUrl: 'https://github.com/DobDub/callmyagent-website',
  release: {
    /** Shown in the header and the install section. */
    stage: 'Pre-alpha',
    /** Set to the Marketplace listing once the extension is published. */
    marketplaceUrl: null as string | null,
    extensionId: 'callmyagent.callmyagent',
    minVsCode: '1.105',
  },
  /** Alpha sign-ups. Web3Forms emails each one to the owner; the key is meant to be public. */
  signup: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '826cc98e-552b-4e31-922f-bb663c799eeb',
  },
} as const;

export const nav = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#contracts', label: 'Contracts' },
  { href: '#safety', label: 'Safety' },
  { href: '#faq', label: 'Questions' },
] as const;
