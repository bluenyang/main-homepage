import { readonly, ref, type Ref } from 'vue';

export interface DarkMode {
  isDarkMode: Ref<boolean>;
  toggleDarkMode: () => void;
}

const THEME_KEY = 'bn-theme';
const LEGACY_KEY = 'darkMode';

type Theme = 'light' | 'dark';

function readTheme(): Theme {
  // index.html sets this before first paint; trust it when present.
  const applied = document.documentElement.getAttribute('data-theme');
  if (applied === 'light' || applied === 'dark') {
    return applied;
  }

  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }

    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy !== null) {
      return legacy === 'true' ? 'dark' : 'light';
    }
  } catch {
    // Storage can be blocked; fall through to the system setting.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');
  try {
    localStorage.setItem(THEME_KEY, theme);
    localStorage.removeItem(LEGACY_KEY);
  } catch {
    // The theme still applies for this visit.
  }
}

const isDarkMode = ref(readTheme() === 'dark');

applyTheme(isDarkMode.value ? 'dark' : 'light');

export function useDarkMode(): DarkMode {
  function toggleDarkMode(): void {
    isDarkMode.value = !isDarkMode.value;
    applyTheme(isDarkMode.value ? 'dark' : 'light');
  }

  return {
    isDarkMode: readonly(isDarkMode),
    toggleDarkMode,
  };
}
