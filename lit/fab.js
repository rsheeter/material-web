import {LitElement, html, css} from 'lit';

export class MdFab extends LitElement {
  static properties = {
    size: {type: String},
    label: {type: String},
    disabled: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: inline-flex;
      cursor: pointer;
    }

    button {
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      border-radius: 16px;
      background-color: var(--md-sys-color-primary-container, #EADDFF);
      color: var(--md-sys-color-on-primary-container, #21005D);
      box-shadow: 0 3px 1px -2px rgba(0,0,0,0.2), 0 2px 2px 0 rgba(0,0,0,0.14), 0 1px 5px 0 rgba(0,0,0,0.12);
      padding: 16px;
      cursor: pointer;
      transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1), background-color 200ms;
    }

    button:hover {
      background-color: var(--md-sys-color-secondary-container, #E8DEF8);
      box-shadow: 0 2px 4px -1px rgba(0,0,0,0.2), 0 4px 5px 0 rgba(0,0,0,0.14), 0 1px 10px 0 rgba(0,0,0,0.12);
    }

    button:active {
      box-shadow: 0 5px 5px -3px rgba(0,0,0,0.2), 0 8px 10px 1px rgba(0,0,0,0.14), 0 3px 14px 2px rgba(0,0,0,0.12);
    }

    :host([size="small"]) button {
      width: 40px;
      height: 40px;
      padding: 8px;
      border-radius: 12px;
    }

    :host([size="large"]) button {
      width: 96px;
      height: 96px;
      padding: 30px;
      border-radius: 28px;
    }

    :host([size="extended"]) button {
      height: 56px;
      padding: 0 16px;
      border-radius: 16px;
      gap: 12px;
    }

    .label {
      font-family: Roboto, sans-serif;
      font-weight: 500;
      letter-spacing: 0.1px;
    }

    :host([disabled]) {
      pointer-events: none;
      opacity: 0.38;
    }
  `;

  constructor() {
    super();
    this.size = 'medium';
    this.label = '';
    this.disabled = false;
  }

  render() {
    return html`
      <button ?disabled=${this.disabled}>
        <slot name="icon"></slot>
        ${this.label ? html`<span class="label">${this.label}</span>` : ''}
        <slot></slot>
      </button>
    `;
  }
}

customElements.define('md-fab', MdFab);
