import { LitElement, css, html } from "lit";
import { DialGeometry } from "../utils/dial-geometry";
import { describeArc } from "../utils/geometry";

export class HaloDial extends LitElement {
  static properties = {
    value: { type: Number },
    size: { type: Number },
  };

  value = 72;
  size = 360;

  static styles = css`
    :host {
      display: block;
      width: 100%;
      max-width: 420px;
      margin: auto;
    }

    svg {
      width: 100%;
      height: auto;
      aspect-ratio: 1;
      overflow: visible;
    }

    .bg {
      fill: none;
      stroke: #1a2029;
      stroke-width: 18;
      stroke-linecap: round;
    }

    .progress {
      fill: none;
      stroke: url(#progressGradient);
      stroke-width: 18;
      stroke-linecap: round;
      filter: url(#glow);
    }

    .icon {
      fill: white;
      font-size: 28px;
      text-anchor: middle;
    }

    .value {
      fill: white;
      font-size: 44px;
      font-weight: 300;
      text-anchor: middle;
    }
  `;

  render() {
    const g = new DialGeometry(this.size);

    const start = 210;
    const sweep = 300;

    const end = start + sweep;
    const progressEnd = start + sweep * (this.value / 100);

    return html`
      <svg
        viewBox="0 0 ${this.size} ${this.size}"
      >
        <defs>
          <linearGradient
            id="progressGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="100%" stop-color="#7fa8ff" />
          </linearGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          class="bg"
          d="${describeArc(
            g.center,
            g.center,
            g.radius,
            start,
            end
          )}"
        />

        <path
          class="progress"
          d="${describeArc(
            g.center,
            g.center,
            g.radius,
            start,
            progressEnd
          )}"
        />

        <circle
          cx="${g.center}"
          cy="${g.center}"
          r="${g.innerRadius}"
          fill="#0E1116"
        />

        <text
          class="icon"
          x="${g.center}"
          y="${g.center - 30}"
        >
          ☀
        </text>

        <text
          class="value"
          x="${g.center}"
          y="${g.center + 18}"
        >
          ${this.value}%
        </text>
      </svg>
    `;
  }
}

customElements.define("halo-dial", HaloDial);