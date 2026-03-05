import {LitElement, html, css} from 'lit';

export class MdTabs extends LitElement {
  static styles = css`
    :host {
      display: flex;
      border-bottom: 1px solid var(--md-sys-color-surface-variant, #cac4d0);
      overflow-x: auto;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

export class MdTab extends LitElement {
  static properties = {
    active: {type: Boolean, reflect: true},
    disabled: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 90px;
      height: 48px;
      padding: 0 16px;
      cursor: pointer;
      font-family: Roboto, sans-serif;
      font-weight: 500;
      color: var(--md-sys-color-on-surface-variant, #49454f);
      position: relative;
      transition: color 200ms;
    }

    :host(:hover) {
      background-color: rgba(0, 0, 0, 0.04);
    }

    :host([active]) {
      color: var(--md-sys-color-primary, #6750a4);
    }

    .indicator {
      display: none;
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 3px;
      background-color: var(--md-sys-color-primary, #6750a4);
      border-radius: 3px 3px 0 0;
    }

    :host([active]) .indicator {
      display: block;
    }

    :host([disabled]) {
      pointer-events: none;
      opacity: 0.38;
    }
  `;

  render() {
    return html`
      <slot></slot>
      <div class="indicator"></div>
    `;
  }
}

customElements.define('md-tabs', MdTabs);
customElements.define('md-tab', MdTab);
