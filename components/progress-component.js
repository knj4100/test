import { LitElement, html, css } from 'lit';

export class ProgressComponent extends LitElement {
  static styles = css`
    :host {
      display: block;
      margin-bottom: 16px;
    }

    .progress-container {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .progress-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .progress-label {
      font-size: 14px;
      font-weight: 500;
      color: #333;
    }

    .progress-value {
      font-size: 14px;
      color: #666;
    }

    .progress-bar {
      width: 100%;
      height: 8px;
      background: #e1e5e9;
      border-radius: 4px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: #007bff;
      border-radius: 4px;
      transition: width 0.3s ease;
    }

    .success .progress-fill {
      background: #28a745;
    }

    .warning .progress-fill {
      background: #ffc107;
    }

    .danger .progress-fill {
      background: #dc3545;
    }
  `;

  static properties = {
    value: { type: Number },
    max: { type: Number },
    label: { type: String },
    variant: { type: String },
    showValue: { type: Boolean },
  };

  constructor() {
    super();
    this.value = 0;
    this.max = 100;
    this.label = '';
    this.variant = 'primary';
    this.showValue = true;
  }

  render() {
    const percentage = Math.min((this.value / this.max) * 100, 100);
    
    return html`
      <div class="progress-container ${this.variant}">
        ${this.label || this.showValue ? html`
          <div class="progress-header">
            ${this.label ? html`<span class="progress-label">${this.label}</span>` : ''}
            ${this.showValue ? html`<span class="progress-value">${this.value}/${this.max}</span>` : ''}
          </div>
        ` : ''}
        
        <div class="progress-bar">
          <div 
            class="progress-fill" 
            style="width: ${percentage}%"
          ></div>
        </div>
      </div>
    `;
  }
}

customElements.define('progress-bar', ProgressComponent);