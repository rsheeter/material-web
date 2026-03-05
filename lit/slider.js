import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Slider.
 */
export class MdSlider extends LitElement {
  static properties = {
    value: {type: Number, reflect: true},
    min: {type: Number},
    max: {type: Number},
    disabled: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: inline-flex;
      position: relative;
      width: 200px;
      height: 44px;
      align-items: center;
      cursor: pointer;
    }

    .track {
      position: absolute;
      left: 0;
      right: 0;
      height: 4px;
      background-color: var(--md-sys-color-surface-container-highest, #E6E0E9);
      border-radius: 2px;
    }

    .active-track {
      position: absolute;
      left: 0;
      height: 4px;
      background-color: var(--md-sys-color-primary, #6750A4);
      border-radius: 2px;
    }

    .handle {
      position: absolute;
      width: 20px;
      height: 20px;
      background-color: var(--md-sys-color-primary, #6750A4);
      border-radius: 50%;
      transform: translateX(-50%);
      transition: box-shadow 200ms;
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

    :host(:active) .handle {
      box-shadow: 0 0 0 10px rgba(103, 80, 164, 0.1);
    }
  `;

  constructor() {
    super();
    this.value = 50;
    this.min = 0;
    this.max = 100;
    this.disabled = false;
  }

  render() {
    const percent = ((this.value - this.min) / (this.max - this.min)) * 100;
    return html`
      <div class="track"></div>
      <div class="active-track" style="width: ${percent}%"></div>
      <div class="handle" style="left: ${percent}%"></div>
      <input type="range" 
             .value="${this.value}" 
             .min="${this.min}" 
             .max="${this.max}"
             ?disabled="${this.disabled}"
             @input="${this._handleInput}">
    `;
  }

  _handleInput(e) {
    this.value = Number(e.target.value);
    this.dispatchEvent(new Event('input', {bubbles: true, composed: true}));
  }
}

customElements.define('md-slider', MdSlider);
