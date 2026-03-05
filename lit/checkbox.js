import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Checkbox.
 */
export class MdCheckbox extends LitElement {
  static properties = {
    checked: {type: Boolean, reflect: true},
    disabled: {type: Boolean, reflect: true},
    indeterminate: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: inline-flex;
      position: relative;
      width: 18px;
      height: 18px;
      margin: 11px;
      cursor: pointer;
      vertical-align: middle;
    }

    .container {
      position: absolute;
      inset: 0;
      border: 2px solid var(--md-sys-color-outline, #79747E);
      border-radius: 2px;
      transition: background-color 200ms, border-color 200ms;
    }

    :host([checked]) .container,
    :host([indeterminate]) .container {
      background-color: var(--md-sys-color-primary, #6750A4);
      border-color: var(--md-sys-color-primary, #6750A4);
    }

    .icon {
      position: absolute;
      inset: 0;
      fill: var(--md-sys-color-on-primary, #ffffff);
      opacity: 0;
      transition: opacity 200ms;
    }

    :host([checked]) .icon {
      opacity: 1;
    }

    input {
      position: absolute;
      inset: -11px;
      width: 40px;
      height: 40px;
      margin: 0;
      opacity: 0;
      cursor: inherit;
    }

    :host([disabled]) {
      pointer-events: none;
      opacity: 0.38;
    }

    :host::after {
      content: '';
      position: absolute;
      inset: -11px;
      border-radius: 50%;
      background-color: var(--md-sys-color-primary, #6750A4);
      opacity: 0;
      transition: opacity 200ms;
    }

    :host(:hover)::after {
      opacity: 0.08;
    }
  `;

  constructor() {
    super();
    this.checked = false;
    this.disabled = false;
    this.indeterminate = false;
  }

  render() {
    return html`
      <div class="container">
        <svg class="icon" viewBox="0 0 18 18">
          <path d="M7 14L2 9l1.41-1.41L7 11.17l7.59-7.59L16 5l-9 9z"></path>
        </svg>
      </div>
      <input type="checkbox" 
             .checked="${this.checked}" 
             ?disabled="${this.disabled}"
             @change="${this._handleChange}">
    `;
  }

  _handleChange(e) {
    this.checked = e.target.checked;
    this.dispatchEvent(new Event('change', {bubbles: true, composed: true}));
  }
}

customElements.define('md-checkbox', MdCheckbox);
