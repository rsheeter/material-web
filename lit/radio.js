import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Radio button.
 */
export class MdRadio extends LitElement {
  static properties = {
    checked: {type: Boolean, reflect: true},
    disabled: {type: Boolean, reflect: true},
    name: {type: String},
    value: {type: String},
  };

  static styles = css`
    :host {
      display: inline-flex;
      position: relative;
      width: 20px;
      height: 20px;
      margin: 10px;
      cursor: pointer;
    }

    .container {
      position: absolute;
      inset: 0;
      border: 2px solid var(--md-sys-color-outline, #79747E);
      border-radius: 50%;
      transition: border-color 200ms;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    :host([checked]) .container {
      border-color: var(--md-sys-color-primary, #6750A4);
    }

    .dot {
      width: 10px;
      height: 10px;
      background-color: var(--md-sys-color-primary, #6750A4);
      border-radius: 50%;
      transform: scale(0);
      transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    :host([checked]) .dot {
      transform: scale(1);
    }

    input {
      position: absolute;
      inset: -10px;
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
      inset: -10px;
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
  }

  render() {
    return html`
      <div class="container">
        <div class="dot"></div>
      </div>
      <input type="radio" 
             .checked="${this.checked}" 
             .name="${this.name}"
             .value="${this.value}"
             ?disabled="${this.disabled}"
             @change="${this._handleChange}">
    `;
  }

  _handleChange(e) {
    this.checked = e.target.checked;
    // Notify others in the same group
    if (this.checked && this.name) {
      const root = this.getRootNode();
      const radios = root.querySelectorAll(`md-radio[name="${this.name}"]`);
      radios.forEach(r => {
        if (r !== this) r.checked = false;
      });
    }
    this.dispatchEvent(new Event('change', {bubbles: true, composed: true}));
  }
}

customElements.define('md-radio', MdRadio);
