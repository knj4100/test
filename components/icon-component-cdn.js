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
    // Call _updateIconContent after a small delay to ensure Shadow DOM is ready
    setTimeout(() => this._updateIconContent(), 0);
  }

  firstUpdated() {
    this._updateIconContent();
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
      
      // Update content after loading
      this._updateIconContent();
      
    } catch (error) {
      console.warn(`Failed to load icon "${this.name}":`, error);
      this._svgContent = 'error';
    }
  }

  _decodeHTMLEntities(text) {
    // HTMLエンティティをデコードする関数
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  }

  _updateIconContent() {
    // Make sure we have shadow root and content
    if (!this.shadowRoot || !this._svgContent || 
        this._svgContent === 'loading' || 
        this._svgContent === 'error') {
      return;
    }
    
    const iconDiv = this.shadowRoot.querySelector('.icon');
    if (iconDiv) {
      // HTMLエンティティをデコードしてからHTMLとして挿入
      const decodedSVG = this._decodeHTMLEntities(this._svgContent);
      
      // より安全なHTML挿入方法を使用
      try {
        iconDiv.innerHTML = decodedSVG;
        
        // もしinnerHTMLが失敗した場合の代替手段
        if (!iconDiv.querySelector('svg')) {
          // createContextualFragmentを使用
          const range = document.createRange();
          const fragment = range.createContextualFragment(decodedSVG);
          iconDiv.innerHTML = '';
          iconDiv.appendChild(fragment);
        }
      } catch (error) {
        console.warn('SVG insertion failed:', error);
        // 最後の手段として、パーサーを使用
        try {
          const parser = new DOMParser();
          const doc = parser.parseFromString(decodedSVG, 'image/svg+xml');
          const svgElement = doc.querySelector('svg');
          if (svgElement) {
            iconDiv.innerHTML = '';
            iconDiv.appendChild(svgElement);
          }
        } catch (parseError) {
          console.error('SVG parsing failed:', parseError);
        }
      }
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

// Check if the custom element is already defined
if (!customElements.get('icon-component')) {
  customElements.define('icon-component', IconComponent);
}