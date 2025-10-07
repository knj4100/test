import { LitElement, html, css } from 'lit';

export class TabsComponent extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .tabs-header {
      display: flex;
      border-bottom: 2px solid #e1e5e9;
      margin-bottom: 16px;
    }

    .tab {
      padding: 12px 24px;
      background: none;
      border: none;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      color: #666;
      border-bottom: 2px solid transparent;
      transition: all 0.2s ease;
    }

    .tab:hover {
      color: #007bff;
      background: #f8f9fa;
    }

    .tab.active {
      color: #007bff;
      border-bottom-color: #007bff;
    }

    .tab-content {
      padding: 16px 0;
    }

    .tab-panel {
      display: none;
    }

    .tab-panel.active {
      display: block;
    }
  `;

  static properties = {
    activeTab: { type: Number },
    tabs: { type: Array },
  };

  constructor() {
    super();
    this.activeTab = 0;
    this.tabs = [
      { label: 'Tab 1', content: 'Content for tab 1' },
      { label: 'Tab 2', content: 'Content for tab 2' },
      { label: 'Tab 3', content: 'Content for tab 3' }
    ];
  }

  render() {
    return html`
      <div class="tabs-header">
        ${this.tabs.map((tab, index) => html`
          <button 
            class="tab ${index === this.activeTab ? 'active' : ''}"
            @click=${() => this._selectTab(index)}
          >
            ${tab.label}
          </button>
        `)}
      </div>
      
      <div class="tab-content">
        ${this.tabs.map((tab, index) => html`
          <div class="tab-panel ${index === this.activeTab ? 'active' : ''}">
            ${tab.content}
            <slot name="tab-${index}"></slot>
          </div>
        `)}
      </div>
    `;
  }

  _selectTab(index) {
    this.activeTab = index;
    this.dispatchEvent(new CustomEvent('tab-change', {
      detail: { activeTab: index },
      bubbles: true
    }));
  }
}

customElements.define('tabs-component', TabsComponent);