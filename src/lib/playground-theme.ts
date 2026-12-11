/**
 * The playground editor's colour scheme, expressed as a Shiki theme.
 *
 * The same three colours as the code on almide.github.io: keywords, strings and
 * comments, with type names a shade apart from the rest.
 *
 * Keep in sync with `almideHighlight` in the playground's `web/editor.js`.
 */
export const playgroundTheme = {
  name: 'almide',
  type: 'dark' as const,
  colors: {
    'editor.background': '#0b1211',
    'editor.foreground': '#dfe9e6',
  },
  settings: [
    { settings: { background: '#0b1211', foreground: '#dfe9e6' } },
    {
      scope: ['keyword', 'keyword.control', 'keyword.declaration', 'storage', 'storage.modifier'],
      settings: { foreground: '#7fd8e8', fontStyle: '' },
    },
    {
      scope: ['string', 'string.quoted', 'constant.character.escape'],
      settings: { foreground: '#7fe6b4' },
    },
    {
      scope: ['comment'],
      settings: { foreground: '#8aa19c', fontStyle: 'italic' },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'variable.language'],
      settings: { foreground: '#dfe9e6' },
    },
    {
      scope: ['entity.name.type', 'support.type', 'support.type.builtin'],
      settings: { foreground: '#bfe3e4' },
    },
    {
      scope: ['support.function.builtin', 'support.module'],
      settings: { foreground: '#dfe9e6' },
    },
    {
      scope: ['entity.name.function', 'meta.function'],
      settings: { foreground: '#dfe9e6' },
    },
    {
      scope: ['variable', 'variable.other', 'meta.interpolation'],
      settings: { foreground: '#dfe9e6' },
    },
    {
      scope: ['keyword.operator', 'punctuation'],
      settings: { foreground: '#a9bdb8' },
    },
  ],
};

export default playgroundTheme;
