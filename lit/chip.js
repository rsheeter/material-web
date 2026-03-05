import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Chip.
 */
export class MdChip extends LitElement {
  static properties = {
    label: {type: String},
    selected: {type: Boolean, reflect: true},
    disabled: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      height: 32px;
      padding: 0 12px;
      border: 1px solid var(--md-sys-color-outline, #79747E);
      border-radius: 8px;
      font-family: Roboto, sans-serif;
      font-size: 14px;
      font-weight: 500;
      color: var(--md-sys-color-on-surface-variant, #49454F);
      cursor: pointer;
      user-select: none;
      transition: background-color 200ms, border-color 200ms;
    }

    :host([selected]) {
      background-color: var(--md-sys-color-secondary-container, #E8DEF8);
      border-color: transparent;
      color: var(--md-sys-color-on-secondary-container, #1D192B);
    }

    :host([disabled]) {
      pointer-events: none;
      opacity: 0.38;
    }

    :host(:hover) {
      background-color: rgba(73, 69, 79, 0.08);
    }

    :host([selected]:hover) {
      background-color: rgba(232, 222, 248, 0.92);
    }
  `;

  constructor() {
    super();
    this.selected = false;
    this.disabled = false;
  }

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define('md-chip', MdChip);
