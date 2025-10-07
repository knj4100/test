import { LitElement, html, css } from 'lit';

export class GaugeComponent extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
    }

    .gauge-container {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .gauge-svg {
      /* 8時の位置 = -225度 (または 135度) */
      transform: rotate(135deg);
    }

    :host([circular]) .gauge-svg {
      /* 円形ゲージは12時の位置から開始 */
      transform: rotate(-90deg);
    }

    .gauge-circle-bg {
      fill: var(--color-system-text-primary);
      opacity: 0.05;
    }

    .gauge-background {
      fill: none;
      stroke: var(--color-system-border-primary);
      stroke-width: var(--gauge-stroke-width, 12);
      stroke-linecap: round;
    }

    .gauge-progress {
      fill: none;
      stroke: var(--gauge-color, var(--color-system-action-primary-default));
      stroke-width: var(--gauge-stroke-width, 12);
      stroke-linecap: round;
      transition: stroke-dashoffset 0.8s ease, stroke 0.3s ease;
    }

    :host([temperature]) .gauge-progress {
      display: none;
    }

    .gauge-content {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }

    :host([circular]) .gauge-content {
      gap: var(--spacing-reference-scale-2);
    }

    .gauge-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--spacing-reference-scale-2);
    }

    :host([circular]) .gauge-icon {
      margin-bottom: 0;
    }

    .gauge-value {
      position: absolute;
      bottom: 10%;
      width: 100%;
      font-size: var(--gauge-value-size, var(--typography-reference-fontSize-2xl));
      font-weight: var(--typography-reference-fontWeight-bold);
      color: var(--color-system-text-primary);
      line-height: 1;
      display: flex;
      align-items: baseline;
      justify-content: center;
      gap: var(--spacing-reference-scale-1);
    }

    :host([circular]) .gauge-value {
      position: static;
      font-size: calc(var(--gauge-value-size, var(--typography-reference-fontSize-2xl)) * 1.2);
    }

    .gauge-number {
      text-align: center;
    }

    .gauge-unit {
      font-size: calc(var(--gauge-value-size, var(--typography-reference-fontSize-2xl)) * 0.6);
      font-weight: var(--typography-reference-fontWeight-normal);
      color: var(--color-system-text-tertiary);
    }

    /* Temperature indicator dot */
    .temperature-dot {
      fill: var(--color-system-background-surface);
      stroke: var(--color-system-text-primary);
      stroke-width: 4;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
    }

    .temperature-dot-svg {
      fill: var(--color-system-background-surface);
      stroke: var(--color-system-text-primary);
      stroke-width: 4 !important;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
      pointer-events: none;
    }

    /* Ensure temperature dot is visible */
    circle.temperature-dot-svg {
      fill: #ffffff;
      stroke: #000000;
      stroke-width: 4;
    }

    @media (prefers-color-scheme: dark) {
      circle.temperature-dot-svg {
        fill: #000000;
        stroke: #ffffff;
      }
    }

    [data-theme="dark"] circle.temperature-dot-svg {
      fill: #000000;
      stroke: #ffffff;
    }

    :host([temperature]) .gauge-value {
      display: none;
    }

    :host([temperature]) .gauge-icon {
      margin-bottom: 0;
    }

    .gauge-label {
      position: absolute;
      bottom: 5%;
      font-size: var(--gauge-label-size, var(--typography-reference-fontSize-sm));
      color: var(--color-system-text-secondary);
      text-align: center;
      line-height: 1.2;
    }

    /* Variant colors */
    :host([variant="success"]) {
      --gauge-color: var(--color-system-action-success-default);
    }

    :host([variant="warning"]) {
      --gauge-color: var(--color-system-action-warning-default);
    }

    :host([variant="danger"]) {
      --gauge-color: var(--color-system-action-danger-default);
    }

    :host([variant="info"]) {
      --gauge-color: var(--color-system-action-primary-default);
    }

    /* Size variants */
    :host([size="small"]) {
      --gauge-size: 120;
      --gauge-stroke-width: 8;
      --gauge-value-size: var(--typography-reference-fontSize-base);
      --gauge-label-size: var(--typography-reference-fontSize-xs);
      --gauge-icon-size: 36px;
    }

    :host([size="medium"]) {
      --gauge-size: 180;
      --gauge-stroke-width: 12;
      --gauge-value-size: var(--typography-reference-fontSize-xl);
      --gauge-label-size: var(--typography-reference-fontSize-sm);
      --gauge-icon-size: 48px;
    }

    :host([size="large"]) {
      --gauge-size: 240;
      --gauge-stroke-width: 16;
      --gauge-value-size: var(--typography-reference-fontSize-3xl);
      --gauge-label-size: var(--typography-reference-fontSize-base);
      --gauge-icon-size: 72px;
    }
  `;

  static properties = {
    value: { type: Number },
    max: { type: Number },
    min: { type: Number },
    label: { type: String },
    icon: { type: String },
    variant: { type: String, reflect: true },
    size: { type: String, reflect: true },
    showValue: { type: Boolean },
    unit: { type: String },
    circular: { type: Boolean, reflect: true },
    temperature: { type: Boolean, reflect: true },
  };

  constructor() {
    super();
    this.value = 0;
    this.max = 100;
    this.min = 0;
    this.label = '';
    this.icon = '';
    this.variant = 'info';
    this.size = 'medium';
    this.showValue = true;
    this.unit = '%';
    this.circular = false;
    this.temperature = false;
  }

  _getCircleParams() {
    const size = parseInt(getComputedStyle(this).getPropertyValue('--gauge-size') || '180');
    const strokeWidth = parseInt(getComputedStyle(this).getPropertyValue('--gauge-stroke-width') || '12');
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    // circular属性がある場合は完全な円（360度）、なければ270度
    const arcAngle = this.circular ? 360 : 270;
    const arcLength = (arcAngle / 360) * circumference;

    return { size, strokeWidth, radius, circumference, arcLength };
  }

  _calculateProgress() {
    const percentage = ((this.value - this.min) / (this.max - this.min)) * 100;
    return Math.min(Math.max(percentage, 0), 100);
  }

  render() {
    const { size, strokeWidth, radius, circumference, arcLength } = this._getCircleParams();
    const center = size / 2;
    const progress = this._calculateProgress();

    // プログレスの長さを計算
    const progressLength = (progress / 100) * arcLength;

    // 残りの部分を透明にする
    const remainingLength = arcLength - progressLength;
    const gapLength = circumference - arcLength;

    const numericValue = Math.round(progress);
    const iconSize = getComputedStyle(this).getPropertyValue('--gauge-icon-size') || '32px';

    // 背景円を一回り大きく（ストローク幅の0.9倍を追加）
    const bgRadius = radius + strokeWidth * 0.9;

    // SVGのサイズを背景円に合わせて拡大
    const padding = strokeWidth * 1.1;
    const svgSize = size + padding * 2;
    const svgCenter = svgSize / 2;

    // 温度モード用の点の位置計算（SVG座標系で計算）
    let dotX = center, dotY = center;

    if (this.temperature) {
      // SVG内部の座標系で計算（回転前）
      // 0度 = 3時の位置（右）から開始
      const progressAngle = (progressLength / circumference) * 360;
      const angleInRadians = (progressAngle * Math.PI) / 180;

      // SVG座標系での位置（回転は考慮しない、SVG自体が回転する）
      dotX = center + radius * Math.cos(angleInRadians);
      dotY = center + radius * Math.sin(angleInRadians);
    }

    return html`
      <div class="gauge-container">
        <svg
          class="gauge-svg"
          width="${size}"
          height="${size}"
          viewBox="${-padding} ${-padding} ${svgSize} ${svgSize}"
        >
          <!-- Circular background -->
          <circle
            class="gauge-circle-bg"
            cx="${center}"
            cy="${center}"
            r="${bgRadius}"
          />
          <!-- Background arc (8時から4時) -->
          <circle
            class="gauge-background"
            cx="${center}"
            cy="${center}"
            r="${radius}"
            stroke-dasharray="${arcLength} ${gapLength}"
            stroke-dashoffset="0"
          />
          <!-- Progress arc -->
          <circle
            class="gauge-progress"
            cx="${center}"
            cy="${center}"
            r="${radius}"
            stroke-dasharray="${progressLength} ${circumference - progressLength}"
            stroke-dashoffset="0"
          />

          <!-- Temperature indicator dot (SVG内に配置) -->
          ${this.temperature ? html`
            <circle
              class="temperature-dot-svg"
              cx="${dotX}"
              cy="${dotY}"
              r="${strokeWidth}"
            />
          ` : ''}
        </svg>

        <div class="gauge-content">
          ${this.icon ? html`
            <div class="gauge-icon">
              <icon-component
                name="${this.icon}"
                size="${iconSize}"
                color="var(--gauge-color)"
              ></icon-component>
            </div>
          ` : ''}

          ${this.showValue ? html`
            <div class="gauge-value">
              <span class="gauge-number">${numericValue}</span>
              <span class="gauge-unit">${this.unit}</span>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }
}

customElements.define('gauge-component', GaugeComponent);
