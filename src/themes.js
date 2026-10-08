// Color themes. Shared by the main process (Theme menu) and the renderer
// (terminal colors and window chrome), so it loads both as a CommonJS module
// and as a plain <script> that sets window.FOLIO_THEMES.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FOLIO_THEMES = factory();
})(typeof self !== 'undefined' ? self : this, () => {
  const ANSI = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
  const bright = (name) => 'bright' + name[0].toUpperCase() + name.slice(1);

  // Builds an xterm.js ITheme from the base colors and the 8 normal + 8 bright ANSI colors.
  function terminal([background, foreground, cursor, selectionBackground], normal, brights) {
    const t = { background, foreground, cursor, cursorAccent: background, selectionBackground };
    ANSI.forEach((name, i) => {
      t[name] = normal[i];
      t[bright(name)] = brights[i];
    });
    return t;
  }

  const themes = [
    // ---- Dark ----
    {
      id: 'folio-dark',
      name: 'Folio Dark',
      kind: 'dark',
      terminal: terminal(
        ['#1e1f22', '#d8dadf', '#e6e6e6', '#3d4d6b'],
        ['#2a2c31', '#f0716b', '#8fce7f', '#e8c46a', '#6aa7f8', '#c792ea', '#5fcfd6', '#c9ccd3'],
        ['#6b7079', '#ff8f88', '#a8e094', '#f3d58a', '#8cbcff', '#d9aaf5', '#7fe0e6', '#f5f6f8'],
      ),
      // Folio's own themes keep the translucent macOS sidebar, so they override
      // the derived chrome colors with hand-tuned ones.
      chrome: {
        sidebarBg: 'transparent',
        sidebarFg: 'rgba(255, 255, 255, 0.88)',
        sidebarMuted: 'rgba(255, 255, 255, 0.45)',
        sidebarHover: 'rgba(255, 255, 255, 0.06)',
        sidebarActive: 'rgba(255, 255, 255, 0.11)',
        divider: 'rgba(0, 0, 0, 0.55)',
        headerFg: 'rgba(255, 255, 255, 0.72)',
        panel: '#2b2d31',
        panelBorder: 'rgba(255, 255, 255, 0.1)',
        inputBg: '#1e1f22',
        accent: '#0a84ff',
        bell: '#ff9f0a',
      },
      search: {
        matchBackground: '#5a4a1a',
        matchOverviewRuler: '#e8c46a',
        activeMatchBackground: '#a0782a',
        activeMatchColorOverviewRuler: '#ffd27a',
      },
    },
    {
      // From the app icon and its design system: true black, green cursor.
      id: 'ink',
      name: 'Ink',
      kind: 'dark',
      terminal: terminal(
        ['#000000', '#e6e9ec', '#2bb680', '#383b3f'],
        ['#222425', '#db3b40', '#2bb680', '#f9bb10', '#5098c1', '#8c8fe0', '#06b6d4', '#cdd0d3'],
        ['#7a7d80', '#e56c70', '#4bd29a', '#fed13b', '#75b1d1', '#a4a7ea', '#67e8f9', '#ffffff'],
      ),
    },
    {
      id: 'catppuccin-mocha',
      name: 'Catppuccin Mocha',
      kind: 'dark',
      terminal: terminal(
        ['#1e1e2e', '#cdd6f4', '#f5e0dc', '#585b70'],
        ['#45475a', '#f38ba8', '#a6e3a1', '#f9e2af', '#89b4fa', '#f5c2e7', '#94e2d5', '#bac2de'],
        ['#585b70', '#f38ba8', '#a6e3a1', '#f9e2af', '#89b4fa', '#f5c2e7', '#94e2d5', '#a6adc8'],
      ),
    },
    {
      id: 'tokyo-night',
      name: 'Tokyo Night',
      kind: 'dark',
      terminal: terminal(
        ['#1a1b26', '#c0caf5', '#c0caf5', '#33467c'],
        ['#15161e', '#f7768e', '#9ece6a', '#e0af68', '#7aa2f7', '#bb9af7', '#7dcfff', '#a9b1d6'],
        ['#414868', '#f7768e', '#9ece6a', '#e0af68', '#7aa2f7', '#bb9af7', '#7dcfff', '#c0caf5'],
      ),
    },
    {
      id: 'dracula',
      name: 'Dracula',
      kind: 'dark',
      terminal: terminal(
        ['#282a36', '#f8f8f2', '#f8f8f2', '#44475a'],
        ['#21222c', '#ff5555', '#50fa7b', '#f1fa8c', '#bd93f9', '#ff79c6', '#8be9fd', '#f8f8f2'],
        ['#6272a4', '#ff6e6e', '#69ff94', '#ffffa5', '#d6acff', '#ff92df', '#a4ffff', '#ffffff'],
      ),
    },
    {
      id: 'nord',
      name: 'Nord',
      kind: 'dark',
      terminal: terminal(
        ['#2e3440', '#d8dee9', '#d8dee9', '#434c5e'],
        ['#3b4252', '#bf616a', '#a3be8c', '#ebcb8b', '#81a1c1', '#b48ead', '#88c0d0', '#e5e9f0'],
        ['#4c566a', '#bf616a', '#a3be8c', '#ebcb8b', '#81a1c1', '#b48ead', '#8fbcbb', '#eceff4'],
      ),
    },
    {
      id: 'one-dark',
      name: 'One Dark',
      kind: 'dark',
      terminal: terminal(
        ['#282c34', '#abb2bf', '#528bff', '#3e4451'],
        ['#3f4451', '#e06c75', '#98c379', '#e5c07b', '#61afef', '#c678dd', '#56b6c2', '#d7dae0'],
        ['#5c6370', '#be5046', '#98c379', '#d19a66', '#61afef', '#c678dd', '#56b6c2', '#ffffff'],
      ),
    },
    {
      // Bright black is base01 instead of the background color so zsh
      // autosuggestions (which use it) stay visible.
      id: 'solarized-dark',
      name: 'Solarized Dark',
      kind: 'dark',
      terminal: terminal(
        ['#002b36', '#839496', '#93a1a1', '#073642'],
        ['#073642', '#dc322f', '#859900', '#b58900', '#268bd2', '#d33682', '#2aa198', '#eee8d5'],
        ['#586e75', '#cb4b16', '#586e75', '#657b83', '#839496', '#6c71c4', '#93a1a1', '#fdf6e3'],
      ),
    },
    {
      id: 'rose-pine',
      name: 'Rosé Pine',
      kind: 'dark',
      terminal: terminal(
        ['#191724', '#e0def4', '#e0def4', '#403d52'],
        ['#26233a', '#eb6f92', '#31748f', '#f6c177', '#9ccfd8', '#c4a7e7', '#ebbcba', '#e0def4'],
        ['#6e6a86', '#eb6f92', '#31748f', '#f6c177', '#9ccfd8', '#c4a7e7', '#ebbcba', '#e0def4'],
      ),
    },
    {
      id: 'github-dark',
      name: 'GitHub Dark',
      kind: 'dark',
      terminal: terminal(
        ['#0d1117', '#e6edf3', '#2f81f7', '#264f78'],
        ['#484f58', '#ff7b72', '#3fb950', '#d29922', '#58a6ff', '#bc8cff', '#39c5cf', '#b1bac4'],
        ['#6e7681', '#ffa198', '#56d364', '#e3b341', '#79c0ff', '#d2a8ff', '#56d4dd', '#ffffff'],
      ),
    },

    // ---- Light ----
    {
      id: 'folio-light',
      name: 'Folio Light',
      kind: 'light',
      terminal: terminal(
        ['#ffffff', '#1f2328', '#1f2328', '#b6d4fe'],
        ['#24292f', '#cf222e', '#116329', '#8a6100', '#0550ae', '#8250df', '#1b7c83', '#6e7781'],
        ['#57606a', '#a40e26', '#1a7f37', '#7d4e00', '#0969da', '#a475f9', '#3192aa', '#8c959f'],
      ),
      chrome: {
        sidebarBg: 'transparent',
        sidebarFg: 'rgba(0, 0, 0, 0.85)',
        sidebarMuted: 'rgba(0, 0, 0, 0.48)',
        sidebarHover: 'rgba(0, 0, 0, 0.05)',
        sidebarActive: 'rgba(0, 0, 0, 0.09)',
        divider: 'rgba(0, 0, 0, 0.1)',
        headerFg: 'rgba(0, 0, 0, 0.7)',
        panel: '#f6f6f7',
        panelBorder: 'rgba(0, 0, 0, 0.12)',
        inputBg: '#ffffff',
        accent: '#007aff',
        bell: '#ff9500',
      },
      search: {
        matchBackground: '#fff1b8',
        matchOverviewRuler: '#d4a72c',
        activeMatchBackground: '#ffd33d',
        activeMatchColorOverviewRuler: '#bf8700',
      },
    },
    {
      id: 'catppuccin-latte',
      name: 'Catppuccin Latte',
      kind: 'light',
      terminal: terminal(
        ['#eff1f5', '#4c4f69', '#dc8a78', '#acb0be'],
        ['#5c5f77', '#d20f39', '#40a02b', '#df8e1d', '#1e66f5', '#ea76cb', '#179299', '#acb0be'],
        ['#6c6f85', '#d20f39', '#40a02b', '#df8e1d', '#1e66f5', '#ea76cb', '#179299', '#bcc0cc'],
      ),
    },
    {
      // Bright black is base1 so autosuggestions read as dim, not invisible.
      id: 'solarized-light',
      name: 'Solarized Light',
      kind: 'light',
      terminal: terminal(
        ['#fdf6e3', '#657b83', '#586e75', '#eee8d5'],
        ['#073642', '#dc322f', '#859900', '#b58900', '#268bd2', '#d33682', '#2aa198', '#eee8d5'],
        ['#93a1a1', '#cb4b16', '#586e75', '#657b83', '#839496', '#6c71c4', '#93a1a1', '#fdf6e3'],
      ),
    },
    {
      id: 'rose-pine-dawn',
      name: 'Rosé Pine Dawn',
      kind: 'light',
      terminal: terminal(
        ['#faf4ed', '#575279', '#575279', '#dfdad9'],
        ['#f2e9e1', '#b4637a', '#286983', '#ea9d34', '#56949f', '#907aa9', '#d7827e', '#575279'],
        ['#9893a5', '#b4637a', '#286983', '#ea9d34', '#56949f', '#907aa9', '#d7827e', '#575279'],
      ),
    },
  ];

  // ---- Colors derived from the terminal palette ----

  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const toHex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => {
    const cb = rgb(b);
    return toHex(rgb(a).map((v, i) => v + (cb[i] - v) * t));
  };
  const brightness = (hex) => rgb(hex).reduce((sum, v, i) => sum + (v / 255) * [0.2126, 0.7152, 0.0722][i], 0);

  // Sidebar, header, and panel colors for a theme, derived from its terminal
  // palette; a theme's own `chrome` entries take precedence.
  function chrome(theme) {
    const { background: bg, foreground: fg, blue, yellow } = theme.terminal;
    const dark = theme.kind === 'dark';
    // The sidebar sits a shade away from the terminal: darker, except on
    // near-black backgrounds where darker would be invisible.
    let sb;
    if (brightness(bg) < 0.03) sb = mix(bg, fg, 0.07);
    else sb = dark ? mix(bg, '#000000', 0.25) : mix(bg, fg, 0.06);
    const derived = {
      sidebarBg: sb,
      sidebarFg: fg,
      sidebarMuted: mix(fg, sb, 0.45),
      sidebarHover: mix(sb, fg, 0.06),
      sidebarActive: mix(sb, fg, dark ? 0.12 : 0.1),
      divider: dark ? mix(sb, '#000000', 0.35) : mix(sb, fg, 0.14),
      headerFg: mix(fg, bg, 0.25),
      panel: mix(bg, fg, dark ? 0.08 : 0.04),
      panelBorder: mix(bg, fg, 0.18),
      inputBg: bg,
      accent: blue,
      bell: yellow,
    };
    return { ...derived, ...theme.chrome };
  }

  // Find-match highlight colors (xterm needs #RRGGBB here).
  function search(theme) {
    const { background: bg, yellow } = theme.terminal;
    return {
      matchBackground: mix(bg, yellow, 0.3),
      matchOverviewRuler: yellow,
      activeMatchBackground: mix(bg, yellow, 0.6),
      activeMatchColorOverviewRuler: yellow,
      ...theme.search,
    };
  }

  const byId = Object.fromEntries(themes.map((t) => [t.id, t]));
  return { themes, byId, chrome, search, defaults: { light: 'folio-light', dark: 'folio-dark' } };
});
