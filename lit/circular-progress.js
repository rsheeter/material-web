import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Circular Progress indicator.
 */
export class MdCircularProgress extends LitElement {
  static properties = {
    value: {type: Number}, // 0 to 1
    indeterminate: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
      width: 48px;
      height: 48px;
      position: relative;
    }

    svg {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }

    circle {
      fill: none;
      stroke: var(--md-sys-color-primary, #6750A4);
      stroke-width: 4px;
      stroke-linecap: round;
      transition: stroke-dasharray 250ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .track {
      stroke: var(--md-sys-color-surface-container-highest, #E6E0E9);
    }

    :host([indeterminate]) svg {
      animation: rotate 2s linear infinite;
    }

    :host([indeterminate]) circle.progress {
      animation: dash 1.5s ease-in-out infinite;
    }

    @keyframes rotate {
      100% { transform: rotate(270deg); }
    }

    @keyframes dash {
      0% { stroke-dasharray: 1, 150; stroke-dashoffset: 0; }
      50% { stroke-dasharray: 90, 150; stroke-dashoffset: -35; }
      100% { stroke-dasharray: 90, 150; stroke-dashoffset: -124; }
    }
  `;

  constructor() {
    super();
    this.value = 0;
    this.indeterminate = false;
  }

  render() {
    const radius = 18;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (this.value * circumference);

    return html`
      <svg viewBox="0 0 48 48">
        <circle class="track" cx="24" cy="24" r="${radius}"></circle>
        <circle class="progress" cx="24" cy="24" r="${radius}"
          stroke-dasharray="${circumference}"
          stroke-dashoffset="${this.indeterminate ? 0 : offset}">
        </circle>
      </svg>
    `;
  }
}

customElements.define('md-circular-progress', MdCircularProgress);
