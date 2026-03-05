import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Linear Progress indicator.
 */
export class MdLinearProgress extends LitElement {
  static properties = {
    value: {type: Number}, // 0 to 1
    indeterminate: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: block;
      height: 4px;
      width: 100%;
      position: relative;
      overflow: hidden;
      background-color: var(--md-sys-color-surface-container-highest, #E6E0E9);
      border-radius: 2px;
    }

    .bar {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      background-color: var(--md-sys-color-primary, #6750A4);
      transition: width 250ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    :host([indeterminate]) .bar {
      width: 100%;
      animation: indeterminate 2s linear infinite;
      transform-origin: left;
    }

    @keyframes indeterminate {
      0% { transform: translateX(-100%) scaleX(0.2); }
      50% { transform: translateX(0%) scaleX(0.5); }
      100% { transform: translateX(100%) scaleX(0.2); }
    }
  `;

  constructor() {
    super();
    this.value = 0;
    this.indeterminate = false;
  }

  render() {
    return html`
      <div class="bar" style="width: ${this.indeterminate ? '100%' : (this.value * 100) + '%'}"></div>
    `;
  }
}

customElements.define('md-linear-progress', MdLinearProgress);
