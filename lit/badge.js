import {LitElement, html, css} from 'lit';

/**
 * A simplified Material 3 Badge.
 */
export class MdBadge extends LitElement {
  static properties = {
    value: {type: String},
  };

  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      min-width: 6px;
      height: 6px;
      padding: 0;
      background-color: var(--md-sys-color-error, #B3261E);
      color: var(--md-sys-color-on-error, #ffffff);
      border-radius: 3px;
      font-family: Roboto, sans-serif;
      font-size: 11px;
      font-weight: 500;
      line-height: 1;
    }

    :host([value]) {
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      border-radius: 8px;
    }
  `;

  render() {
    return html`${this.value}`;
  }
}

customElements.define('md-badge', MdBadge);
