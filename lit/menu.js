import {LitElement, html, css} from 'lit';

export class MdMenu extends LitElement {
  static properties = {
    open: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: none;
      position: absolute;
      z-index: 100;
      min-width: 112px;
      background-color: var(--md-sys-color-surface-container, #f3edf7);
      box-shadow: 0 2px 4px -1px rgba(0,0,0,0.2), 0 4px 5px 0 rgba(0,0,0,0.14), 0 1px 10px 0 rgba(0,0,0,0.12);
      border-radius: 4px;
      padding: 8px 0;
    }

    :host([open]) {
      display: flex;
      flex-direction: column;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

export class MdMenuItem extends LitElement {
  static properties = {
    disabled: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: flex;
      align-items: center;
      height: 48px;
      padding: 0 12px;
      cursor: pointer;
      font-family: Roboto, sans-serif;
      font-size: 14px;
      transition: background-color 200ms;
    }

    :host(:hover) {
      background-color: rgba(0, 0, 0, 0.08);
    }

    :host([disabled]) {
      pointer-events: none;
      opacity: 0.38;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define('md-menu', MdMenu);
customElements.define('md-menu-item', MdMenuItem);
