import { LitElement, html, css } from 'lit';

export class TooltipComponent extends LitElement {
  static styles = css`
    :host {
      position: relative;
      display: inline-block;
    }

    .tooltip {
      position: absolute;
      background: #333;
      color: white;
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 12px;
      white-space: nowrap;
      z-index: 1000;
      opacity: 0;
      visibility: hidden;
      transition: all 0.2s ease;
      pointer-events: none;
    }

    .tooltip.visible {
      opacity: 1;
      visibility: visible;
    }

    .tooltip.top {
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%) translateY(-8px);
      margin-bottom: 8px;
    }

    .tooltip.bottom {
      top: 100%;
      left: 50%;
      transform: translateX(-50%) translateY(8px);
      margin-top: 8px;
    }

    .tooltip.left {
      right: 100%;
      top: 50%;
      transform: translateY(-50%) translateX(-8px);
      margin-right: 8px;
    }

    .tooltip.right {
      left: 100%;
      top: 50%;
      transform: translateY(-50%) translateX(8px);
      margin-left: 8px;
    }

    .tooltip::after {
      content: '';
      position: absolute;
      width: 0;
      height: 0;
      border: 4px solid transparent;
    }

    .tooltip.top::after {
      top: 100%;
      left: 50%;
      margin-left: -4px;
      border-top-color: #333;
    }

    .tooltip.bottom::after {
      bottom: 100%;
      left: 50%;
      margin-left: -4px;
      border-bottom-color: #333;
    }

    .tooltip.left::after {
      left: 100%;
      top: 50%;
      margin-top: -4px;
      border-left-color: #333;
    }

    .tooltip.right::after {
      right: 100%;
      top: 50%;
      margin-top: -4px;
      border-right-color: #333;
    }
  `;

  static properties = {
    text: { type: String },
    position: { type: String },
    visible: { type: Boolean },
  };

  constructor() {
    super();
    this.text = '';
    this.position = 'top';
    this.visible = false;
  }

  render() {
    return html`
      <div 
        @mouseenter=${this._show}
        @mouseleave=${this._hide}
      >
        <slot></slot>
      </div>
      
      <div class="tooltip ${this.position} ${this.visible ? 'visible' : ''}">
        ${this.text}
      </div>
    `;
  }

  _show() {
    this.visible = true;
  }

  _hide() {
    this.visible = false;
  }
}

customElements.define('tooltip-component', TooltipComponent);