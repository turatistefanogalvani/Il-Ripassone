import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { GiocoService } from '../../services/gioco-service';
import { CartService } from '../../services/cart-service';
import { Gioco } from '../../models/gioco.model';

@Component({
  selector: 'app-lista-giochi',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './lista-giochi.html',
  styleUrl: './lista-giochi.css'
})
export class ListaGiochi implements OnInit {
  private service = inject(GiocoService);
  cart = inject(CartService);
  giochi = signal<Gioco[]>([]);
  loading = signal(true);
  errore = signal('');

  ngOnInit() {
    this.service.getGiochi().subscribe({
      next: dati => {
        this.giochi.set(dati);
        this.loading.set(false);
      },
      error: err => {
        this.errore.set('Errore ' + err.status);
        this.loading.set(false);
      }
    });
  }
}