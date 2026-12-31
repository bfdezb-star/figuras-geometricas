import { FiguraGeometrica } from './figura-geometrica';

export class TrianguloEscaleno extends FiguraGeometrica {
  protected ladoA: number;
  protected ladoB: number;
  protected ladoC: number;

  constructor(
    ladoA: number,
    ladoB: number,
    ladoC: number,
    nombre = 'Triángulo Escaleno'
  ) {
    super(nombre);
    this.ladoA = ladoA;
    this.ladoB = ladoB;
    this.ladoC = ladoC;
  }

  public calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}