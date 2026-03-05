import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Divider.
 */
export class MdDivider extends LitElement {
  static properties = {
    inset: {type: Boolean, reflect: true},
    vertical: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: block;
      height: 1px;
      background-color: var(--md-sys-color-outline-variant, #CAC4D0);
    }

    :host([inset]) {
      margin-left: 16px;
    }

    :host([vertical]) {
      display: inline-block;
      width: 1px;
      height: 100%;
      vertical-align: middle;
    }
  `;

  constructor() {
    super();
    this.inset = false;
    this.vertical = false;
  }

  render() {
    return html``;
  }
}

customElements.define('md-divider', MdDivider);
