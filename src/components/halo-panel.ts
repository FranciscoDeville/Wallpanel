import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("halo-panel")
export class HaloPanel extends LitElement {

  static styles = css`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .panel {
      display: flex;
      justify-content: center;
      align-items: center;

      width: 100%;
      min-height: 100vh;

      background: #0E1116;

      color: white;

      font-family:
        Inter,
        system-ui,
        sans-serif;
    }

    h1{
      font-size:32px;
      font-weight:300;
      letter-spacing:2px;
    }
  `;

  render() {

    return html`

      <div class="panel">

          <h1>HALO PANEL</h1>

      </div>

    `;

  }

}