import { LitElement, html, css } from 'lit';

export class InputComponent extends LitElement {
  static styles = css`
    :host {
      display: block;
      margin-bottom: 16px;
    }

    .input-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    label {
      font-weight: 500;
      color: #333;
      font-size: 14px;
    }

    input, textarea {
      padding: 12px;
      border: 2px solid #e1e5e9;
      border-radius: 6px;
      font-size: 14px;
      transition: border-color 0.2s ease;
      font-family: inherit;
    }

    input:focus, textarea:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0,123,255,0.1);
    }

    .error {
      border-color: #dc3545;
    }

    .error-message {
      color: #dc3545;
      font-size: 12px;
      margin-top: 4px;
    }

    .success {
      border-color: #28a745;
    }
  `;

  static properties = {
    label: { type: String },
    type: { type: String },
    placeholder: { type: String },
    value: { type: String },
    error: { type: String },
    required: { type: Boolean },
    multiline: { type: Boolean },
  };

  constructor() {
    super();
    this.label = '';
    this.type = 'text';
    this.placeholder = '';
    this.value = '';
    this.error = '';
    this.required = false;
    this.multiline = false;
  }

  render() {
    return html`
      <div class="input-group">
        ${this.label ? html`<label>${this.label} ${this.required ? '*' : ''}</label>` : ''}
        ${this.multiline 
          ? html`<textarea 
              class="${this.error ? 'error' : ''}"
              placeholder=${this.placeholder}
              .value=${this.value}
              @input=${this._handleInput}
              ?required=${this.required}
            ></textarea>`
          : html`<input 
              type=${this.type}
              class="${this.error ? 'error' : ''}"
              placeholder=${this.placeholder}
              .value=${this.value}
              @input=${this._handleInput}
              ?required=${this.required}
            />`
        }
        ${this.error ? html`<div class="error-message">${this.error}</div>` : ''}
      </div>
    `;
  }

  _handleInput(e) {
    this.value = e.target.value;
    this.dispatchEvent(new CustomEvent('input-change', {
      detail: { value: this.value },
      bubbles: true
    }));
  }
}

customElements.define('input-component', InputComponent);