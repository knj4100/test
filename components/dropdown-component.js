import { LitElement, html, css } from 'lit';

export class DropdownComponent extends LitElement {
  static styles = css`
    :host {
      position: relative;
      display: inline-block;
    }

    .dropdown-trigger {
      padding: 12px 16px;
      background: white;
      border: 2px solid #e1e5e9;
      border-radius: 6px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 200px;
    }

    .dropdown-trigger:hover {
      border-color: #007bff;
    }

    .dropdown-arrow {
      transition: transform 0.2s ease;
    }

    .dropdown-arrow.open {
      transform: rotate(180deg);
    }

    .dropdown-menu {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: white;
      border: 1px solid #e1e5e9;
      border-radius: 6px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 1000;
      max-height: 200px;
      overflow-y: auto;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-10px);
      transition: all 0.2s ease;
    }

    .dropdown-menu.open {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .dropdown-item {
      padding: 12px 16px;
      cursor: pointer;
      border-bottom: 1px solid #f8f9fa;
      transition: background 0.2s ease;
    }

    .dropdown-item:hover {
      background: #f8f9fa;
    }

    .dropdown-item:last-child {
      border-bottom: none;
    }
  `;

  static properties = {
    open: { type: Boolean },
    value: { type: String },
    placeholder: { type: String },
    options: { type: Array },
  };

  constructor() {
    super();
    this.open = false;
    this.value = '';
    this.placeholder = 'Select an option';
    this.options = [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3' },
    ];
  }

  render() {
    const selectedOption = this.options.find(opt => opt.value === this.value);
    
    return html`
      <div class="dropdown-trigger" @click=${this._toggle}>
        <span>${selectedOption ? selectedOption.label : this.placeholder}</span>
        <span class="dropdown-arrow ${this.open ? 'open' : ''}">▼</span>
      </div>
      
      <div class="dropdown-menu ${this.open ? 'open' : ''}">
        ${this.options.map(option => html`
          <div 
            class="dropdown-item"
            @click=${() => this._selectOption(option)}
          >
            ${option.label}
          </div>
        `)}
      </div>
    `;
  }

  _toggle() {
    this.open = !this.open;
  }

  _selectOption(option) {
    this.value = option.value;
    this.open = false;
    this.dispatchEvent(new CustomEvent('option-select', {
      detail: { value: option.value, label: option.label },
      bubbles: true
    }));
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this._handleOutsideClick.bind(this));
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('click', this._handleOutsideClick.bind(this));
  }

  _handleOutsideClick(e) {
    if (!this.contains(e.target)) {
      this.open = false;
    }
  }
}

customElements.define('dropdown-component', DropdownComponent);