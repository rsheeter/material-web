import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Button.
 * Supports variants: filled (default), outlined, text, elevated, tonal.
 */
export class MdButton extends LitElement {
  static properties = {
    variant: {type: String, reflect: true},
    disabled: {type: Boolean, reflect: true},
    href: {type: String},
  };

  static styles = css`
    :host {
      display: inline-flex;
      position: relative;
      height: 40px;
      border-radius: 20px;
      font-family: var(--md-sys-typescale-label-large-font, Roboto, sans-serif);
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.1px;
      user-select: none;
      transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      padding: 0 24px;
      border: none;
      outline: none;
      background: none;
      color: inherit;
      cursor: pointer;
      text-decoration: none;
      border-radius: inherit;
    }

    /* Filled (Default) */
    :host([variant="filled"]) {
      background-color: var(--md-sys-color-primary, #6750A4);
      color: var(--md-sys-color-on-primary, #ffffff);
    }

    /* Outlined */
    :host([variant="outlined"]) {
      border: 1px solid var(--md-sys-color-outline, #79747E);
      color: var(--md-sys-color-primary, #6750A4);
    }

    /* Text */
    :host([variant="text"]) {
      color: var(--md-sys-color-primary, #6750A4);
    }

    /* Elevated */
    :host([variant="elevated"]) {
      background-color: var(--md-sys-color-surface-container-low, #F7F2FA);
      color: var(--md-sys-color-primary, #6750A4);
      box-shadow: 0 1px 3px 1px rgba(0,0,0,0.15), 0 1px 2px rgba(0,0,0,0.3);
    }

    /* Tonal */
    :host([variant="tonal"]) {
      background-color: var(--md-sys-color-secondary-container, #E8DEF8);
      color: var(--md-sys-color-on-secondary-container, #1D192B);
    }

    :host([disabled]) {
      pointer-events: none;
      opacity: 0.38;
      box-shadow: none;
    }

    .button:hover::before {
      content: '';
      position: absolute;
      inset: 0;
      background-color: currentColor;
      opacity: 0.08;
      border-radius: inherit;
    }
  `;

  constructor() {
    super();
    this.variant = 'filled';
    this.disabled = false;
  }

  render() {
    return this.href 
      ? html`<a class="button" href="${this.href}"><slot></slot></a>`
      : html`<button class="button" ?disabled="${this.disabled}"><slot></slot></button>`;
  }
}

customElements.define('md-button', MdButton);
