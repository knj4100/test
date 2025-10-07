import { LitElement, html, css } from 'lit';

export class IconComponent extends LitElement {
  static properties = {
    name: { type: String },
    size: { type: String },
    color: { type: String },
    _svgContent: { type: String, state: true }
  };

  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .icon {
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 0;
    }

    .icon svg {
      width: var(--icon-size, 24px);
      height: var(--icon-size, 24px);
      fill: var(--icon-color, currentColor);
      transition: fill 0.2s ease;
    }

    .loading {
      width: var(--icon-size, 24px);
      height: var(--icon-size, 24px);
      background: var(--color-system-text-disabled, #ccc);
      border-radius: 2px;
      opacity: 0.3;
    }

    .error {
      width: var(--icon-size, 24px);
      height: var(--icon-size, 24px);
      background: var(--color-system-feedback-error-text, #ef4444);
      border-radius: 2px;
      opacity: 0.5;
      position: relative;
    }

    .error::before {
      content: '?';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: white;
      font-size: 12px;
      font-weight: bold;
    }
  `;

  constructor() {
    super();
    this.name = '';
    this.size = '24px';
    this.color = 'currentColor';
    this._svgContent = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this._loadIcon();
  }

  updated(changedProperties) {
    if (changedProperties.has('name')) {
      this._loadIcon();
    }
    if (changedProperties.has('size')) {
      this.style.setProperty('--icon-size', this.size);
    }
    if (changedProperties.has('color')) {
      this.style.setProperty('--icon-color', this.color);
    }
  }

  async _loadIcon() {
    if (!this.name) {
      this._svgContent = null;
      return;
    }

    try {
      this._svgContent = 'loading';
      
      // Fetch SVG file from the symbols folder
      const response = await fetch(`./asset/symbols/${this.name}.svg`);
      
      if (!response.ok) {
        throw new Error(`Icon "${this.name}" not found`);
      }
      
      const svgText = await response.text();
      
      // Parse and clean the SVG content
      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
      const svgElement = svgDoc.querySelector('svg');
      
      if (!svgElement) {
        throw new Error(`Invalid SVG content for "${this.name}"`);
      }
      
      // Remove fixed dimensions and fill to allow CSS control
      svgElement.removeAttribute('width');
      svgElement.removeAttribute('height');
      svgElement.removeAttribute('fill');
      
      // Also remove fill from path elements to allow CSS control
      const paths = svgElement.querySelectorAll('path');
      paths.forEach(path => path.removeAttribute('fill'));
      
      this._svgContent = svgElement.outerHTML;
      
    } catch (error) {
      console.warn(`Failed to load icon "${this.name}":`, error);
      this._svgContent = 'error';
    }
  }

  firstUpdated() {
    this._updateIconContent();
  }

  updated(changedProperties) {
    super.updated(changedProperties);
    this._updateIconContent();
  }

  _updateIconContent() {
    const iconDiv = this.shadowRoot.querySelector('.icon');
    if (iconDiv && this._svgContent && 
        this._svgContent !== 'loading' && 
        this._svgContent !== 'error') {
      iconDiv.innerHTML = this._svgContent;
    }
  }

  render() {
    if (this._svgContent === 'loading') {
      return html`<div class="loading"></div>`;
    }
    
    if (this._svgContent === 'error') {
      return html`<div class="error"></div>`;
    }
    
    if (!this._svgContent) {
      return html``;
    }

    return html`<div class="icon"></div>`;
  }
}

// Define the custom element
customElements.define('icon-component', IconComponent);