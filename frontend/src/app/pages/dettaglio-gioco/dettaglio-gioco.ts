import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { GiocoService } from '../../services/gioco-service';
import { CartService } from '../../services/cart-service';
import { Gioco } from '../../models/gioco.model';

@Component({
  selector: 'app-dettaglio-gioco',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './dettaglio-gioco.html',
  styleUrl: './dettaglio-gioco.css'
})
export class DettaglioGioco implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(GiocoService);
  cart = inject(CartService);
  gioco = signal<Gioco | null>(null);
  errore = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getGioco(id).subscribe({
      next: g => this.gioco.set(g),
      error: e => this.errore.set(e.status === 404
                    ? 'Gioco inesistente' : 'Errore server')
    });
  }
}