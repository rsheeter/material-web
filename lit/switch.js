import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Switch.
 */
export class MdSwitch extends LitElement {
  static properties = {
    selected: {type: Boolean, reflect: true},
    disabled: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: inline-flex;
      position: relative;
      width: 52px;
      height: 32px;
      cursor: pointer;
    }

    .track {
      position: absolute;
      inset: 0;
      background-color: var(--md-sys-color-surface-container-highest, #E6E0E9);
      border: 2px solid var(--md-sys-color-outline, #79747E);
      border-radius: 16px;
      transition: background-color 200ms, border-color 200ms;
    }

    :host([selected]) .track {
      background-color: var(--md-sys-color-primary, #6750A4);
      border-color: var(--md-sys-color-primary, #6750A4);
    }

    .handle {
      position: absolute;
      top: 50%;
      left: 4px;
      width: 16px;
      height: 16px;
      background-color: var(--md-sys-color-outline, #79747E);
      border-radius: 50%;
      transform: translateY(-50%);
      transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1), 
                  width 200ms, height 200ms, background-color 200ms;
    }

    :host([selected]) .handle {
      left: calc(100% - 28px);
      width: 24px;
      height: 24px;
      background-color: var(--md-sys-color-on-primary, #ffffff);
    }

    input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      cursor: inherit;
    }

    :host([disabled]) {
      pointer-events: none;
      opacity: 0.38;
    }
  `;

  constructor() {
    super();
    this.selected = false;
    this.disabled = false;
  }

  render() {
    return html`
      <div class="track"></div>
      <div class="handle"></div>
      <input type="checkbox" 
             role="switch"
             .checked="${this.selected}" 
             ?disabled="${this.disabled}"
             @change="${this._handleChange}">
    `;
  }

  _handleChange(e) {
    this.selected = e.target.checked;
    this.dispatchEvent(new Event('change', {bubbles: true, composed: true}));
  }
}

customElements.define('md-switch', MdSwitch);
