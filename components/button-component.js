import { LitElement, html, css } from 'lit';

export class ButtonComponent extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
    }

    .btn {
      padding: var(--component-system-button-padding-y) var(--component-system-button-padding-x);
      border: var(--component-system-button-borderWidth) solid transparent;
      border-radius: var(--component-system-button-borderRadius);
      font-size: var(--component-system-button-fontSize);
      font-weight: var(--component-system-button-fontWeight);
      font-family: var(--typography-reference-fontFamily-sans);
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: var(--spacing-reference-scale-2);
      outline: none;
    }

    .btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .btn:active {
      transform: translateY(0);
    }

    .btn:focus {
      box-shadow: 0 0 0 3px var(--color-system-border-focus);
    }

    .primary {
      background: var(--color-system-action-primary-default);
      color: var(--color-system-text-inverse);
    }

    .primary:hover {
      background: var(--color-system-action-primary-hover);
    }

    .primary:active {
      background: var(--color-system-action-primary-active);
    }

    .secondary {
      background: var(--color-system-action-secondary-default);
      color: var(--color-system-text-inverse);
    }

    .secondary:hover {
      background: var(--color-system-action-secondary-hover);
    }

    .secondary:active {
      background: var(--color-system-action-secondary-active);
    }

    .success {
      background: var(--color-system-action-success-default);
      color: var(--color-system-text-inverse);
    }

    .success:hover {
      background: var(--color-system-action-success-hover);
    }

    .success:active {
      background: var(--color-system-action-success-active);
    }

    .danger {
      background: var(--color-system-action-danger-default);
      color: var(--color-system-text-inverse);
    }

    .danger:hover {
      background: var(--color-system-action-danger-hover);
    }

    .danger:active {
      background: var(--color-system-action-danger-active);
    }

    .outline {
      background: transparent;
      border-color: var(--color-system-action-primary-default);
      color: var(--color-system-action-primary-default);
    }

    .outline:hover {
      background: var(--color-system-action-primary-default);
      color: var(--color-system-text-inverse);
    }

    .btn:disabled {
      background: var(--color-system-action-primary-disabled);
      color: var(--color-system-text-disabled);
      cursor: not-allowed;
      transform: none;
    }
  `;

  static properties = {
    variant: { type: String },
    size: { type: String },
    disabled: { type: Boolean },
  };

  constructor() {
    super();
    this.variant = 'primary';
    this.size = 'medium';
    this.disabled = false;
  }

  render() {
    return html`
      <button 
        class="btn ${this.variant}" 
        ?disabled=${this.disabled}
        @click=${this._handleClick}
      >
        <slot></slot>
      </button>
    `;
  }

  _handleClick(e) {
    this.dispatchEvent(new CustomEvent('button-click', {
      detail: { variant: this.variant },
      bubbles: true
    }));
  }
}

customElements.define('button-component', ButtonComponent);