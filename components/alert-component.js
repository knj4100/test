import { LitElement, html, css } from 'lit';

export class AlertComponent extends LitElement {
  static styles = css`
    :host {
      display: block;
      margin-bottom: var(--spacing-reference-scale-4);
    }

    .alert {
      padding: var(--component-system-alert-padding);
      border-radius: var(--component-system-alert-borderRadius);
      border: var(--component-system-alert-borderWidth) solid;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--spacing-reference-scale-3);
      font-family: var(--typography-reference-fontFamily-sans);
    }

    .alert-content {
      display: flex;
      align-items: center;
      gap: var(--spacing-reference-scale-2);
      flex: 1;
    }

    .alert-icon {
      font-size: var(--typography-reference-fontSize-lg);
      font-weight: var(--typography-reference-fontWeight-bold);
    }

    .alert-message {
      flex: 1;
      font-size: var(--typography-reference-fontSize-sm);
    }

    .close-btn {
      background: none;
      border: none;
      font-size: var(--typography-reference-fontSize-lg);
      cursor: pointer;
      padding: 0;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--border-reference-radius-base);
      opacity: 0.7;
      transition: opacity 0.2s ease;
    }

    .close-btn:hover {
      opacity: 1;
    }

    .success {
      background: var(--color-system-feedback-success-background);
      border-color: var(--color-system-feedback-success-border);
      color: var(--color-system-feedback-success-text);
    }

    .info {
      background: var(--color-system-feedback-info-background);
      border-color: var(--color-system-feedback-info-border);
      color: var(--color-system-feedback-info-text);
    }

    .warning {
      background: var(--color-system-feedback-warning-background);
      border-color: var(--color-system-feedback-warning-border);
      color: var(--color-system-feedback-warning-text);
    }

    .error {
      background: var(--color-system-feedback-error-background);
      border-color: var(--color-system-feedback-error-border);
      color: var(--color-system-feedback-error-text);
    }
  `;

  static properties = {
    type: { type: String },
    message: { type: String },
    dismissible: { type: Boolean },
    visible: { type: Boolean },
  };

  constructor() {
    super();
    this.type = 'info';
    this.message = '';
    this.dismissible = false;
    this.visible = true;
  }

  render() {
    if (!this.visible) return html``;

    const icons = {
      success: '✓',
      info: 'ℹ',
      warning: '⚠',
      error: '✕'
    };

    return html`
      <div class="alert ${this.type}">
        <div class="alert-content">
          <span class="alert-icon">${icons[this.type] || icons.info}</span>
          <div class="alert-message">
            ${this.message}
            <slot></slot>
          </div>
        </div>
        ${this.dismissible ? html`
          <button class="close-btn" @click=${this._dismiss}>×</button>
        ` : ''}
      </div>
    `;
  }

  _dismiss() {
    this.visible = false;
    this.dispatchEvent(new CustomEvent('alert-dismiss', {
      detail: { type: this.type },
      bubbles: true
    }));
  }
}

customElements.define('alert-component', AlertComponent);