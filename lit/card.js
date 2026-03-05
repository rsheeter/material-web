import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Card.
 * Supports variants: elevated (default), filled, outlined.
 */
export class MdCard extends LitElement {
  static properties = {
    variant: {type: String, reflect: true},
  };

  static styles = css`
    :host {
      display: block;
      border-radius: 12px;
      overflow: hidden;
      background-color: var(--md-sys-color-surface, #FEF7FF);
      transition: box-shadow 200ms, background-color 200ms;
    }

    .container {
      padding: 16px;
      height: 100%;
      box-sizing: border-box;
    }

    :host([variant="elevated"]) {
      background-color: var(--md-sys-color-surface-container-low, #F7F2FA);
      box-shadow: 0 1px 3px 1px rgba(0,0,0,0.15), 0 1px 2px rgba(0,0,0,0.3);
    }

    :host([variant="filled"]) {
      background-color: var(--md-sys-color-surface-container-highest, #E6E0E9);
    }

    :host([variant="outlined"]) {
      background-color: var(--md-sys-color-surface, #FEF7FF);
      border: 1px solid var(--md-sys-color-outline-variant, #CAC4D0);
    }
  `;

  constructor() {
    super();
    this.variant = 'elevated';
  }

  render() {
    return html`<div class="container"><slot></slot></div>`;
  }
}

customElements.define('md-card', MdCard);
