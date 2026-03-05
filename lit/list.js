import {LitElement, html, css} from 'lit';

export class MdList extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      padding: 8px 0;
      background-color: var(--md-sys-color-surface, #fef7ff);
      color: var(--md-sys-color-on-surface, #1d1b20);
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}

export class MdListItem extends LitElement {
  static properties = {
    disabled: {type: Boolean, reflect: true},
    headline: {type: String},
    supportingText: {type: String},
  };

  static styles = css`
    :host {
      display: flex;
      align-items: center;
      min-height: 56px;
      padding: 8px 16px;
      cursor: pointer;
      position: relative;
      transition: background-color 200ms;
    }

    :host(:hover) {
      background-color: rgba(0, 0, 0, 0.04);
    }

    :host(:active) {
      background-color: rgba(0, 0, 0, 0.08);
    }

    :host([disabled]) {
      pointer-events: none;
      opacity: 0.38;
    }

    .text {
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .headline {
      font-family: Roboto, sans-serif;
      font-size: 16px;
      line-height: 24px;
    }

    .supporting-text {
      font-family: Roboto, sans-serif;
      font-size: 14px;
      line-height: 20px;
      color: var(--md-sys-color-on-surface-variant, #49454f);
    }
  `;

  render() {
    return html`
      <slot name="start"></slot>
      <div class="text">
        <div class="headline">${this.headline}<slot></slot></div>
        ${this.supportingText ? html`<div class="supporting-text">${this.supportingText}</div>` : ''}
      </div>
      <slot name="end"></slot>
    `;
  }
}

customElements.define('md-list', MdList);
customElements.define('md-list-item', MdListItem);
