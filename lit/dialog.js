import {LitElement, html, css} from 'lit';

export class MdDialog extends LitElement {
  static properties = {
    open: {type: Boolean, reflect: true},
  };

  static styles = css`
    :host {
      display: contents;
    }

    dialog {
      padding: 0;
      border: none;
      border-radius: 28px;
      background-color: var(--md-sys-color-surface-container-high, #ece6f0);
      color: var(--md-sys-color-on-surface, #1d1b20);
      max-width: 560px;
      min-width: 280px;
      box-shadow: 0 11px 15px -7px rgba(0,0,0,0.2), 0 24px 38px 3px rgba(0,0,0,0.14), 0 9px 46px 8px rgba(0,0,0,0.12);
    }

    dialog::backdrop {
      background-color: rgba(0, 0, 0, 0.32);
    }

    .container {
      display: flex;
      flex-direction: column;
      padding: 24px;
    }

    .headline {
      font-family: Roboto, sans-serif;
      font-size: 24px;
      line-height: 32px;
      margin-bottom: 16px;
    }

    .content {
      font-family: Roboto, sans-serif;
      font-size: 14px;
      line-height: 20px;
      color: var(--md-sys-color-on-surface-variant, #49454f);
      margin-bottom: 24px;
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }
  `;

  updated(changedProperties) {
    const dialog = this.shadowRoot.querySelector('dialog');
    if (changedProperties.has('open')) {
      if (this.open) {
        dialog.showModal();
      } else {
        dialog.close();
      }
    }
  }

  render() {
    return html`
      <dialog @cancel=${() => (this.open = false)}>
        <div class="container">
          <div class="headline">
            <slot name="headline"></slot>
          </div>
          <div class="content">
            <slot></slot>
          </div>
          <div class="actions">
            <slot name="actions"></slot>
          </div>
        </div>
      </dialog>
    `;
  }
}

customElements.define('md-dialog', MdDialog);
