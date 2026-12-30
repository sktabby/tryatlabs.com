import type { Block } from './types';

// Small helpers for writing the longer teaching notes. In code samples,
// `print(...)  # value` shows the exact output; every sample has been run.

export const h = (text: string): Block => ({ kind: 'h', text });
export const p = (text: string): Block => ({ kind: 'p', text });
export const list = (...items: string[]): Block => ({ kind: 'list', items });
export const code = (c: string): Block => ({ kind: 'code', lang: 'python', code: c.trim() });
export const mistakes = (...items: string[]): Block[] => [h('Common mistakes'), list(...items)];
export const tip = (text: string): Block => ({ kind: 'callout', text });
