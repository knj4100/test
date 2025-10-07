import { LitElement, html, css } from 'lit';

export class ThemeSwitcher extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
    }

    .theme-switcher {
      display: flex;
      align-items: center;
      gap: var(--spacing-reference-scale-2);
      padding: var(--spacing-reference-scale-2) var(--spacing-reference-scale-3);
      background: var(--color-system-background-surface);
      border: var(--border-reference-width-1) solid var(--color-system-border-primary);
      border-radius: var(--border-reference-radius-md);
      font-family: var(--typography-reference-fontFamily-sans);
      font-size: var(--typography-reference-fontSize-sm);
    }

    .theme-option {
      padding: var(--spacing-reference-scale-1) var(--spacing-reference-scale-2);
      border-radius: var(--border-reference-radius-sm);
      cursor: pointer;
      transition: all 0.2s ease;
      color: var(--color-system-text-secondary);
    }

    .theme-option:hover {
      background: var(--color-system-background-secondary);
      color: var(--color-system-text-primary);
    }

    .theme-option.active {
      background: var(--color-system-action-primary-default);
      color: var(--color-system-text-inverse);
    }

    .theme-label {
      margin-right: var(--spacing-reference-scale-2);
      color: var(--color-system-text-primary);
      font-weight: var(--typography-reference-fontWeight-medium);
    }
  `;

  static properties = {
    currentTheme: { type: String },
  };

  constructor() {
    super();
    this.currentTheme = 'default';
  }

  render() {
    return html`
      <div class="theme-switcher">
        <span class="theme-label">Theme:</span>
        <span 
          class="theme-option ${this.currentTheme === 'default' ? 'active' : ''}"
          @click=${() => this._setTheme('default')}
        >
          ☀️ Light
        </span>
        <span 
          class="theme-option ${this.currentTheme === 'dark' ? 'active' : ''}"
          @click=${() => this._setTheme('dark')}
        >
          🌙 Dark
        </span>
      </div>
    `;
  }

  _setTheme(theme) {
    this.currentTheme = theme;
    
    // Apply theme to document
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    // Store preference
    localStorage.setItem('theme', theme);

    // Dispatch theme change event
    this.dispatchEvent(new CustomEvent('theme-change', {
      detail: { theme },
      bubbles: true
    }));
  }

  connectedCallback() {
    super.connectedCallback();
    
    // Load saved theme preference or detect system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'default');
    
    // Set theme immediately without animation
    this.currentTheme = initialTheme;
    if (initialTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  firstUpdated() {
    super.firstUpdated();
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        this._setTheme(e.matches ? 'dark' : 'default');
      }
    });
  }
}

customElements.define('theme-switcher', ThemeSwitcher);