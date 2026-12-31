import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard } from '@ionic/angular/ion-card';
import { IonCardHeader } from '@ionic/angular/ion-card-header';
import { IonCardTitle } from '@ionic/angular/ion-card-title';
import { IonCardSubtitle } from '@ionic/angular/ion-card-subtitle';
import { IonCardContent } from '@ionic/angular/ion-card-content';
import { IonItem } from '@ionic/angular/ion-item';
import { IonInput } from '@ionic/angular/ion-input';
import { IonButton } from '@ionic/angular/ion-button';
import { IonImg } from '@ionic/angular/ion-img';
import { TrianguloEscaleno } from '../../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonItem,
    IonInput,
    IonButton,
    IonImg,
  ],
})
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro: number | null = null;
  mostrarResultado = false;

  calcular(): void {
    if (
      this.ladoA === null || this.ladoA <= 0 ||
      this.ladoB === null || this.ladoB <= 0 ||
      this.ladoC === null || this.ladoC <= 0
    ) {
      this.perimetro = null;
      this.mostrarResultado = false;
      return;
    }

    const figura = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
    this.perimetro = figura.calcularPerimetro();
    this.mostrarResultado = true;
  }
}