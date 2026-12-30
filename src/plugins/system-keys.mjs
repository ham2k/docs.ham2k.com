// @ts-check
// Shows each reader the keyboard shortcuts of their own system.
//
//   <kbd>Cmd/Ctrl-K</kbd>        ⌘K on a Mac, Ctrl-K elsewhere
//   <other-keys></other-keys>    the shortcut before it, as the other system has it:
//                                "(Ctrl-K on Windows and Linux)" on a Mac
//   <other-keys><kbd>Cmd/Ctrl-↓</kbd> and <kbd>Cmd/Ctrl-↑</kbd></other-keys>
//                                the same, for several shortcuts at once
//
// Both versions are in the page. The script in `systemKeysScript` marks the reader's
// system on <html>, and src/styles/ham2k.css hides the version for the other one.

const KEYS = {
  'Cmd/Ctrl': { mac: '⌘', pc: 'Ctrl' },
  'Option/Alt': { mac: '⌥', pc: 'Alt' },
  Shift: { mac: '⇧', pc: 'Shift' },
};

const WORDS = {
  en: { mac: 'on Macs', pc: 'on Windows and Linux' },
  es: { mac: 'en Mac', pc: 'en Windows y Linux' },
};

/** Goes in the <head>, so that the page never shows the wrong keys first. */
export const systemKeysScript =
  "if (!/mac|iphone|ipad|ipod/i.test(navigator.userAgentData?.platform || navigator.platform)) document.documentElement.dataset.keys = 'pc';";

/** @param {string} mac @param {string} pc */
const either = (mac, pc) =>
  `<span class="on-mac">${mac}</span><span class="on-pc">${pc}</span>`;

// Between keycaps the dash is hidden, but it's there when you copy the text.
const DASH = '<span class="key-dash">-</span>';

/** @param {string} text */
const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/**
 * Both versions of a shortcut, or nothing if it's the same on every system.
 * @param {string} text
 */
function shortcut(text) {
  if (!/Cmd|Ctrl\/|Option|\/Alt/.test(text)) return undefined;
  // "Cmd/Ctrl--" arrives with its two dashes turned into a longer one.
  const [, modifiers, key] =
    text.replace(/–$/, '--').match(/^((?:(?:Cmd\/Ctrl|Option\/Alt|Shift)(?:-|$))+)(.*)$/) ?? [];
  if (modifiers === undefined) {
    throw new Error(`Can't read the shortcut "${text}". Write it like Cmd/Ctrl-Shift-K.`);
  }
  const names = modifiers.split('-').filter(Boolean);
  /** @param {'mac' | 'pc'} system */
  const keys = (system) =>
    [...names.map((name) => KEYS[/** @type {keyof typeof KEYS} */ (name)][system]), key]
      .filter(Boolean)
      .map((name) => `<kbd>${escape(name)}</kbd>`);
  /** @param {string} html */
  const together = (html) => `<span class="shortcut">${html}</span>`;
  return { mac: together(keys('mac').join('')), pc: together(keys('pc').join(DASH)) };
}

/** @returns {NonNullable<import('@astrojs/markdown-satteri').SatteriProcessorOptions['mdastPlugins']>[number]} */
export function systemKeys() {
  return {
    name: 'system-keys',
    html(node, ctx) {
      // Handle all of a paragraph's or cell's shortcuts at its first tag.
      const parent = ctx.parent(node);
      if (!parent || parent.children.findIndex((child) => child.type === 'html') !== ctx.indexOf(node)) return;

      const words = WORDS[ctx.fileURL?.pathname.includes('/docs/es/') ? 'es' : 'en'];
      const nodes = [...parent.children];
      /** @param {number} index */
      const value = (index) => {
        const child = nodes[index];
        return child && 'value' in child ? child.value : undefined;
      };
      /** @param {number} from @param {number} to @param {string} html */
      const replace = (from, to, html) => {
        ctx.replaceNode(nodes[from], { type: 'html', value: html });
        for (let i = from + 1; i <= to; i++) ctx.removeNode(nodes[i]);
      };

      /** @type {ReturnType<typeof shortcut>} */
      let last;
      for (let i = 0; i < nodes.length; i++) {
        if (value(i) === '<kbd>' && value(i + 2) === '</kbd>') {
          const keys = shortcut(value(i + 1) ?? '');
          if (keys) {
            replace(i, i + 2, either(keys.mac, keys.pc));
            last = keys;
          }
          i += 2;
        } else if (value(i) === '-' && value(i - 1) === '</kbd>' && value(i + 1) === '<kbd>') {
          replace(i, i, DASH);
        } else if (value(i) === '<other-keys>') {
          const end = nodes.findIndex((_, j) => j > i && value(j) === '</other-keys>');
          if (end < 0) throw new Error('<other-keys> has no </other-keys> in the same paragraph.');
          const other = { mac: '', pc: '' };
          for (let j = i + 1; j < end; j++) {
            const keys = value(j) === '<kbd>' ? shortcut(value(j + 1) ?? '') : undefined;
            const text = value(j);
            if (text === undefined) throw new Error('<other-keys> can only have text and <kbd>.');
            other.mac += keys?.mac ?? (nodes[j].type === 'text' ? escape(text) : text);
            other.pc += keys?.pc ?? (nodes[j].type === 'text' ? escape(text) : text);
            if (keys) j += 2;
          }
          const { mac, pc } = end === i + 1 ? (last ?? {}) : other;
          if (!mac) throw new Error('An empty <other-keys> needs a shortcut before it.');
          replace(i, end, either(`(${pc} ${words.pc})`, `(${mac} ${words.mac})`)
            .replaceAll('<span class="on-', '<span data-pagefind-ignore class="on-'));
          i = end;
        }
      }
    },
  };
}
