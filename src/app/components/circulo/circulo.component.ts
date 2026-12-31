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
import { Circulo } from '../../models/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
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
export class CirculoComponent {
  radio: number | null = null;
  perimetro: number | null = null;
  mostrarResultado = false;

  calcular(): void {
    if (this.radio === null || this.radio <= 0) {
      this.perimetro = null;
      this.mostrarResultado = false;
      return;
    }

    const figura = new Circulo(this.radio);
    this.perimetro = figura.calcularPerimetro();
    this.mostrarResultado = true;
  }
}