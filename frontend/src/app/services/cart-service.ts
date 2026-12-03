import { Injectable } from '@angular/core';
import { Gioco } from '../models/gioco.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  giochi: Gioco[] = [];

  aggiungi(g: Gioco) { this.giochi.push(g); }

  get totale() {
    return this.giochi.reduce((s, g) => s + g.prezzo_scontato, 0);
  }

  svuota() { this.giochi = []; }
}