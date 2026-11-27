import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { NasaService, Apod } from '../services/nasa-service';

@Component({
  imports: [],
  selector: 'app-nasa',
  styleUrl: './nasa.css',
  templateUrl: './nasa.html',
})
export class Nasa {
  private readonly nasaService = inject(NasaService);

  readonly apod = signal<Apod | null>(null);
  readonly settimana = signal<Apod[]>([]);
  readonly loading = signal(false);
  readonly errore = signal<string | null>(null);
  readonly oggi = new Date().toISOString().slice(0, 10); // es. "2026-09-30"

  constructor() {
    this.carica();
  }

  carica(data?: string): void {
    this.loading.set(true);
    this.errore.set(null);
    this.nasaService.getApod(data).subscribe({
      next: (dati) => {
        this.apod.set(dati);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errore.set(this.messaggioErrore(err));
        this.loading.set(false);
      },
    });
  }

  // Prova tu (livello 3): i sette giorni che finiscono con la data scelta
  caricaSettimana(fine: string): void {
    const d = new Date(fine);
    d.setDate(d.getDate() - 6);
    const inizio = d.toISOString().slice(0, 10);
    this.loading.set(true);
    this.errore.set(null);
    this.nasaService.getSettimana(inizio, fine).subscribe({
      next: (foto) => {
        this.settimana.set(foto);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errore.set(this.messaggioErrore(err));
        this.loading.set(false);
      },
    });
  }

  private messaggioErrore(err: HttpErrorResponse): string {
    switch (err.status) {
      case 0:
        return 'Nessuna risposta dal server: controlla la connessione.';
      case 400:
        return 'Data non valida: scegli un giorno tra il 16 giugno 1995 e oggi.';
      case 403:
        return 'Chiave API non valida: controlla nasaKey nei file di environment.';
      case 404:
        return 'Nessuna foto per questa data: forse non è ancora stata pubblicata.';
      case 429:
        return 'Troppe richieste: hai superato il limite della chiave. Riprova più tardi.';
      default:
        return `Errore ${err.status}: ${err.message}`;
    }
  }
}
