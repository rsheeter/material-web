import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Segmented Button Set.
 */
export class MdSegmentedButtonSet extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      border-radius: 20px;
      overflow: hidden;
      border: 1px solid var(--md-sys-color-outline, #79747E);
    }

    ::slotted(md-segmented-button) {
      border-right: 1px solid var(--md-sys-color-outline, #79747E);
    }

    ::slotted(md-segmented-button:last-of-type) {
      border-right: none;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

/**
 * A simplified Material 3 Segmented Button.
 */
export class MdSegmentedButton extends LitElement {
  static properties = {
    selected: {type: Boolean, reflect: true},
    disabled: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 40px;
      padding: 0 16px;
      background-color: transparent;
      color: var(--md-sys-color-on-surface, #1D1B20);
      font-family: Roboto, sans-serif;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      user-select: none;
      transition: background-color 200ms;
    }

    :host([selected]) {
      background-color: var(--md-sys-color-secondary-container, #E8DEF8);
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

    .icon {
      margin-right: 8px;
      font-size: 18px;
      display: none;
    }

    :host([selected]) .icon {
      display: inline-block;
    }
  `;

  constructor() {
    super();
    this.selected = false;
    this.disabled = false;
  }

  render() {
    return html`
      <span class="icon">✓</span>
      <slot></slot>
    `;
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('click', () => {
      this.selected = !this.selected;
      this.dispatchEvent(new Event('change', {bubbles: true, composed: true}));
    });
  }
}

customElements.define('md-segmented-button-set', MdSegmentedButtonSet);
customElements.define('md-segmented-button', MdSegmentedButton);
