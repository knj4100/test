import { LitElement, html, css } from 'lit';

export class WidgetComponent extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .widget-container {
      background: var(--color-system-background-surface);
      border: var(--border-reference-width-1) solid var(--color-system-border-primary);
      border-radius: var(--widget-border-radius, var(--border-reference-radius-2xl));
      padding: var(--widget-padding, var(--spacing-reference-scale-6));
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      transition: box-shadow 0.3s ease, transform 0.3s ease;
    }

    .widget-container:hover {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
      transform: translateY(-2px);
    }

    .widget-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--spacing-reference-scale-4);
      gap: var(--spacing-reference-scale-3);
    }

    .widget-title {
      font-size: var(--widget-title-size, var(--typography-reference-fontSize-lg));
      font-weight: var(--typography-reference-fontWeight-semibold);
      color: var(--color-system-text-primary);
      margin: 0;
    }

    .widget-subtitle {
      font-size: var(--widget-subtitle-size, var(--typography-reference-fontSize-sm));
      color: var(--color-system-text-secondary);
      margin: var(--spacing-reference-scale-1) 0 0 0;
    }

    .widget-actions {
      display: flex;
      gap: var(--spacing-reference-scale-2);
      align-items: center;
    }

    .widget-body {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--spacing-reference-scale-4);
    }

    .widget-footer {
      margin-top: var(--spacing-reference-scale-4);
      padding-top: var(--spacing-reference-scale-4);
      border-top: var(--border-reference-width-1) solid var(--color-system-border-primary);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    /* Size variants */
    :host([size="small"]) {
      --widget-padding: var(--spacing-reference-scale-4);
      --widget-title-size: var(--typography-reference-fontSize-base);
      --widget-subtitle-size: var(--typography-reference-fontSize-xs);
    }

    :host([size="medium"]) {
      --widget-padding: var(--spacing-reference-scale-6);
      --widget-title-size: var(--typography-reference-fontSize-lg);
      --widget-subtitle-size: var(--typography-reference-fontSize-sm);
    }

    :host([size="large"]) {
      --widget-padding: var(--spacing-reference-scale-8);
      --widget-title-size: var(--typography-reference-fontSize-xl);
      --widget-subtitle-size: var(--typography-reference-fontSize-base);
    }

    /* Elevated variant */
    :host([elevated]) .widget-container {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }

    :host([elevated]) .widget-container:hover {
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    }

    /* Accent border variant */
    :host([accent="primary"]) .widget-container {
      border-top: 4px solid var(--color-system-action-primary-default);
    }

    :host([accent="success"]) .widget-container {
      border-top: 4px solid var(--color-system-action-success-default);
    }

    :host([accent="warning"]) .widget-container {
      border-top: 4px solid var(--color-system-action-warning-default);
    }

    :host([accent="danger"]) .widget-container {
      border-top: 4px solid var(--color-system-action-danger-default);
    }

    /* Hide sections if not used */
    .widget-header:empty,
    .widget-footer:empty {
      display: none;
    }
  `;

  static properties = {
    title: { type: String },
    subtitle: { type: String },
    size: { type: String, reflect: true },
    elevated: { type: Boolean, reflect: true },
    accent: { type: String, reflect: true },
  };

  constructor() {
    super();
    this.title = '';
    this.subtitle = '';
    this.size = 'medium';
    this.elevated = false;
    this.accent = '';
  }

  render() {
    return html`
      <div class="widget-container">
        ${this.title || this.subtitle || this._hasHeaderSlot() ? html`
          <div class="widget-header">
            <div>
              ${this.title ? html`<h3 class="widget-title">${this.title}</h3>` : ''}
              ${this.subtitle ? html`<p class="widget-subtitle">${this.subtitle}</p>` : ''}
            </div>
            <div class="widget-actions">
              <slot name="actions"></slot>
            </div>
          </div>
        ` : ''}

        <div class="widget-body">
          <slot></slot>
        </div>

        ${this._hasFooterSlot() ? html`
          <div class="widget-footer">
            <slot name="footer"></slot>
          </div>
        ` : ''}
      </div>
    `;
  }

  _hasHeaderSlot() {
    return this.querySelector('[slot="actions"]');
  }

  _hasFooterSlot() {
    return this.querySelector('[slot="footer"]');
  }
}

customElements.define('widget-component', WidgetComponent);
