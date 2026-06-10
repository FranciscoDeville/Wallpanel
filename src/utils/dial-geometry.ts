export class DialGeometry {
  public size: number;

  constructor(size: number) {
    this.size = size;
  }

  get center(): number {
    return this.size / 2;
  }

  get fontSize(): number {
    return this.size * 0.12;
  }

  get radius(): number {
    return this.size * 0.39;
  }

  get stroke(): number {
    return this.size * 0.05;
  }

  get innerRadius(): number {
    return this.size * 0.245;
  }
}
