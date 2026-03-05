import {LitElement, html, css} from 'lit';

export class MdIcon extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      font-family: 'Material Icons';
      font-weight: normal;
      font-style: normal;
      font-size: 24px;
      line-height: 1;
      letter-spacing: normal;
      text-transform: none;
      white-space: nowrap;
      word-wrap: normal;
      direction: ltr;
      -webkit-font-feature-settings: 'liga';
      -webkit-font-smoothing: antialiased;
      width: 24px;
      height: 24px;
      align-items: center;
      justify-content: center;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

customElements.define('md-icon', MdIcon);
