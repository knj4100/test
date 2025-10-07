import { LitElement, html, css } from 'lit';

export class CardComponent extends LitElement {
  static styles = css`
    :host {
      display: block;
      margin-bottom: 16px;
    }

    .card {
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      overflow: hidden;
      transition: box-shadow 0.2s ease;
    }

    .card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .card-header {
      padding: 16px;
      border-bottom: 1px solid #e1e5e9;
      background: #f8f9fa;
    }

    .card-title {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      color: #333;
    }

    .card-subtitle {
      margin: 4px 0 0 0;
      font-size: 14px;
      color: #666;
    }

    .card-body {
      padding: 16px;
    }

    .card-footer {
      padding: 16px;
      border-top: 1px solid #e1e5e9;
      background: #f8f9fa;
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }

    .elevated {
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
  `;

  static properties = {
    title: { type: String },
    subtitle: { type: String },
    elevated: { type: Boolean },
  };

  constructor() {
    super();
    this.title = '';
    this.subtitle = '';
    this.elevated = false;
  }

  render() {
    return html`
      <div class="card ${this.elevated ? 'elevated' : ''}">
        ${this.title || this.subtitle ? html`
          <div class="card-header">
            ${this.title ? html`<h3 class="card-title">${this.title}</h3>` : ''}
            ${this.subtitle ? html`<p class="card-subtitle">${this.subtitle}</p>` : ''}
          </div>
        ` : ''}
        
        <div class="card-body">
          <slot></slot>
        </div>

        <div class="card-footer">
          <slot name="footer"></slot>
        </div>
      </div>
    `;
  }
}

customElements.define('card-component', CardComponent);