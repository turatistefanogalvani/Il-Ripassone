import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart-service';
import { GiocoService } from '../../services/gioco-service';

@Component({
  selector: 'app-carrello',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './carrello.html',
  styleUrl: './carrello.css'
})
export class Carrello {
  cart = inject(CartService);
  private service = inject(GiocoService);
  cliente = '';
  esito = signal('');

  conferma() {
    this.service.creaOrdine({
      cliente: this.cliente,
      totale: this.cart.totale,
      giochi: this.cart.giochi.map(g => g.id)   // solo gli id
    }).subscribe({
      next: r => {
        this.esito.set('Ordine n. ' + r.id);
        this.cart.svuota();
      },
      error: e => this.esito.set('Errore ' + e.status)
    });
  }
}