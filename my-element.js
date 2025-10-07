import { LitElement, html, css } from 'lit';

export class MyElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      padding: 25px;
      color: var(--my-element-text-color, #000);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    .greeting {
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 16px;
    }

    .counter {
      font-size: 18px;
      margin-bottom: 16px;
    }

    button {
      background: #4CAF50;
      border: none;
      color: white;
      padding: 10px 20px;
      text-align: center;
      text-decoration: none;
      display: inline-block;
      font-size: 16px;
      margin: 4px 2px;
      cursor: pointer;
      border-radius: 4px;
    }

    button:hover {
      background: #45a049;
    }

    input {
      padding: 8px;
      font-size: 16px;
      border: 1px solid #ddd;
      border-radius: 4px;
      margin-right: 8px;
    }
  `;

  static properties = {
    title: { type: String },
    counter: { type: Number },
  };

  constructor() {
    super();
    this.title = 'Hello World!';
    this.counter = 0;
  }

  render() {
    return html`
      <div class="greeting">${this.title}</div>
      <div class="counter">Count: ${this.counter}</div>
      <button @click=${this._increment}>Increment</button>
      <button @click=${this._decrement}>Decrement</button>
      <div style="margin-top: 16px;">
        <input 
          type="text" 
          .value=${this.title} 
          @input=${this._titleChanged}
          placeholder="Enter new title"
        />
        <button @click=${this._reset}>Reset Counter</button>
      </div>
    `;
  }

  _increment() {
    this.counter++;
  }

  _decrement() {
    this.counter--;
  }

  _titleChanged(e) {
    this.title = e.target.value;
  }

  _reset() {
    this.counter = 0;
  }
}

customElements.define('my-element', MyElement);