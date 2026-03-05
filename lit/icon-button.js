import {LitElement, html, css} from 'lit';

export class MdIconButton extends LitElement {
  static properties = {
    variant: {type: String},
    disabled: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: inline-flex;
      width: 40px;
      height: 40px;
      position: relative;
    }

    button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      border: none;
      border-radius: 50%;
      background: none;
      color: inherit;
      cursor: pointer;
      padding: 0;
      outline: none;
      transition: background-color 200ms cubic-bezier(0.2, 0, 0, 1);
    }

    button:hover {
      background-color: rgba(0, 0, 0, 0.08);
    }

    button:focus-visible {
      outline: 2px solid var(--md-sys-color-primary, #6750A4);
      outline-offset: 2px;
    }

    button:active {
      background-color: rgba(0, 0, 0, 0.12);
    }

    :host([disabled]) {
      pointer-events: none;
      opacity: 0.38;
    }

    /* Variants */
    :host([variant="filled"]) button {
      background-color: var(--md-sys-color-primary, #6750A4);
      color: var(--md-sys-color-on-primary, #ffffff);
    }
    :host([variant="filled"]) button:hover {
      background-color: var(--md-sys-color-primary-container, #EADDFF);
      color: var(--md-sys-color-on-primary-container, #21005D);
    }

    :host([variant="tonal"]) button {
      background-color: var(--md-sys-color-secondary-container, #E8DEF8);
      color: var(--md-sys-color-on-secondary-container, #1D192B);
    }

    :host([variant="outlined"]) button {
      border: 1px solid var(--md-sys-color-outline, #79747E);
    }
  `;

  constructor() {
    super();
    this.variant = 'standard';
    this.disabled = false;
  }

  render() {
    return html`
      <button ?disabled=${this.disabled}>
        <slot></slot>
      </button>
    `;
  }
}

customElements.define('md-icon-button', MdIconButton);
