import { LitElement, html, css } from 'lit';

export class ToggleComponent extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .toggle {
      position: relative;
      width: 48px;
      height: 24px;
      background: #ccc;
      border-radius: 12px;
      cursor: pointer;
      transition: background 0.2s ease;
    }

    .toggle.checked {
      background: #007bff;
    }

    .toggle-handle {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 20px;
      height: 20px;
      background: white;
      border-radius: 50%;
      transition: transform 0.2s ease;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }

    .toggle.checked .toggle-handle {
      transform: translateX(24px);
    }

    .toggle-label {
      font-size: 14px;
      color: #333;
      cursor: pointer;
    }

    .toggle:focus {
      outline: 2px solid #007bff;
      outline-offset: 2px;
    }
  `;

  static properties = {
    checked: { type: Boolean },
    label: { type: String },
    disabled: { type: Boolean },
  };

  constructor() {
    super();
    this.checked = false;
    this.label = '';
    this.disabled = false;
  }

  render() {
    return html`
      <div 
        class="toggle ${this.checked ? 'checked' : ''}"
        @click=${this._toggle}
        @keydown=${this._handleKeydown}
        tabindex="0"
        role="switch"
        aria-checked=${this.checked}
        ?disabled=${this.disabled}
      >
        <div class="toggle-handle"></div>
      </div>
      ${this.label ? html`
        <label class="toggle-label" @click=${this._toggle}>
          ${this.label}
        </label>
      ` : ''}
    `;
  }

  _toggle() {
    if (!this.disabled) {
      this.checked = !this.checked;
      this.dispatchEvent(new CustomEvent('toggle-change', {
        detail: { checked: this.checked },
        bubbles: true
      }));
    }
  }

  _handleKeydown(e) {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      this._toggle();
    }
  }
}

customElements.define('toggle-component', ToggleComponent);