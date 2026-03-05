import {LitElement, html, css} from 'lit';

export class MdTextField extends LitElement {
  static properties = {
    variant: {type: String},
    label: {type: String},
    value: {type: String},
    disabled: {type: Boolean, reflect: true},
    placeholder: {type: String},
  };

  static styles = css`
    :host {
      display: inline-flex;
      flex-direction: column;
      min-width: 210px;
    }

    .container {
      position: relative;
      display: flex;
      flex-direction: column;
      background-color: var(--md-sys-color-surface-container-highest, #e6e0e9);
      border-radius: 4px 4px 0 0;
      padding: 8px 16px;
      transition: background-color 200ms;
    }

    .container::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 1px;
      background-color: var(--md-sys-color-on-surface-variant, #49454f);
    }

    :host(:focus-within) .container::after {
      height: 2px;
      background-color: var(--md-sys-color-primary, #6750a4);
    }

    label {
      font-family: Roboto, sans-serif;
      font-size: 12px;
      color: var(--md-sys-color-on-surface-variant, #49454f);
    }

    input {
      border: none;
      background: none;
      padding: 4px 0;
      font-family: Roboto, sans-serif;
      font-size: 16px;
      color: var(--md-sys-color-on-surface, #1d1b20);
      outline: none;
    }

    /* Outlined */
    :host([variant="outlined"]) .container {
      background: none;
      border: 1px solid var(--md-sys-color-outline, #79747e);
      border-radius: 4px;
    }

    :host([variant="outlined"]) .container::after {
      display: none;
    }

    :host([variant="outlined"]:focus-within) .container {
      border: 2px solid var(--md-sys-color-primary, #6750a4);
    }

    :host([disabled]) {
      pointer-events: none;
      opacity: 0.38;
    }
  `;

  constructor() {
    super();
    this.variant = 'filled';
    this.label = '';
    this.value = '';
    this.disabled = false;
    this.placeholder = '';
  }

  render() {
    return html`
      <div class="container">
        ${this.label ? html`<label>${this.label}</label>` : ''}
        <input 
          .value=${this.value} 
          ?disabled=${this.disabled}
          placeholder=${this.placeholder}
          @input=${(e) => this.value = e.target.value}
        >
      </div>
    `;
  }
}

customElements.define('md-text-field', MdTextField);
