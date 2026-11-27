# Risposte – Laboratorio 04.02

1. **A che cosa serve `provideHttpClient()` e in quale file si scrive?**
   Registra e configura il client HTTP (`HttpClient`) per tutta l'applicazione, così può essere iniettato nei servizi con `inject(HttpClient)`. È anche il punto in cui si aggiungono gli interceptor (ad esempio per allegare un token). Si scrive nell'array `providers` di `src/app/app.config.ts`.

2. **Perché `getFact()` restituisce un `Observable<CatFact>` e non direttamente un `CatFact`? Quando parte la richiesta?**
   Perché la risposta arriva dalla rete in modo asincrono, dopo un tempo non noto: l'`Observable` è la "promessa" di un dato futuro. Il dato non può essere restituito subito senza bloccare la pagina. La richiesta parte solo quando qualcuno chiama `subscribe()` (nel componente, dentro `nuovoFatto()`); la risposta arriva dopo, nel callback `next`.

3. **Perché `fatto`, `loading` ed `errore` sono signal? Che cosa rischieresti con proprietà semplici?**
   Sono valori che cambiano nel tempo e che il template deve mostrare; i signal notificano ad Angular ogni cambiamento. Angular è zoneless e i componenti sono `OnPush`: se salvassi la risposta HTTP in una proprietà semplice, il dato cambierebbe ma la pagina non si aggiornerebbe (o solo dopo un clic o un altro evento), pur essendo la risposta arrivata nella scheda Network.

4. **La richiesta a `catfact.ninja` nella scheda Network.**
   Metodo `GET` verso `https://catfact.ninja/fact`, stato `200 OK`, `Content-Type: application/json`, durata di qualche decina/centinaio di millisecondi. In modalità **Offline** la richiesta non parte: compare l'alert rosso "Impossibile caricare il fatto: Http failure response for https://catfact.ninja/fact: 0 undefined". Lo stato `0` significa "nessuna risposta": la richiesta non è mai arrivata a un server (rete assente, DNS, CORS, ecc.), quindi non esiste un vero codice HTTP.

5. **Perché `ng g environments` crea due file? Quale usa `ng serve` e quale `ng build`?**
   Perché le configurazioni sono due: sviluppo e produzione. `ng serve` usa la configurazione di sviluppo e, grazie a `fileReplacements` in `angular.json`, sostituisce `environment.ts` con `environment.development.ts`. `ng build` (produzione) usa `environment.ts`. Nel codice si importa sempre e solo `environment`; per questo la chiave va scritta in entrambi i file.

6. **Perché i due file di environment sono nel `.gitignore` e `environment.example.ts` no? Che cosa deve fare chi clona?**
   I due file contengono la chiave personale (una credenziale): non deve finire su GitHub, dove i bot la troverebbero e la userebbero. `environment.example.ts` contiene solo il segnaposto `DEMO_KEY`, serve da modello e quindi va committato. Chi clona deve copiarlo in `environment.ts` e `environment.development.ts` (comandi `cp` nel README) e inserire la propria chiave.

7. **Che cosa fa `HttpParams` e perché si scrive `params = params.set(...)`?**
   Costruisce la query string (`?api_key=...&date=...`) e codifica i caratteri speciali. È **immutabile**: `set` non modifica l'oggetto ma ne restituisce uno nuovo, perciò bisogna riassegnare il risultato; con il solo `params.set('date', data)` la data andrebbe persa.

8. **Quali codici di stato gestisce la pagina NASA?**
   - `0`: nessuna risposta dal server (connessione assente);
   - `400`: data non valida (fuori dall'intervallo 16/06/1995 – oggi);
   - `403`: chiave API non valida o mancante;
   - `404`: nessuna foto per quella data (non ancora pubblicata);
   - `429`: troppe richieste, limite della chiave superato;
   - altri: messaggio generico con codice e testo dell'errore.

9. **Perché a scuola `DEMO_KEY` si esaurisce molto prima che a casa?**
   Il limite della `DEMO_KEY` è per indirizzo IP. A scuola tutti i computer escono su Internet con lo stesso IP pubblico, quindi le richieste di tutta la classe si sommano e il limite orario si esaurisce in pochi minuti (poi arriva `429`). A casa c'è un solo utente. Con una chiave personale il limite è per chiave ed è molto più alto.

10. **La chiave è fuori da GitHub ma visibile nella scheda Network: è un problema?**
    Sì, quando la chiave deve restare davvero segreta o quando ha costi/permessi importanti: chiunque usi l'app può leggerla nella scheda Network (o nel bundle JavaScript) e riusarla. Per la chiave gratuita della NASA il rischio è modesto (al massimo qualcuno consuma il limite), quindi è accettabile in un laboratorio. Per chiavi sensibili la soluzione è tenerle in un **backend** (es. Flask) che fa da intermediario: il browser chiama il backend, il backend aggiunge la chiave e chiama l'API esterna, e la chiave non lascia mai il server.

## Prove in autonomia

- **Livello 1** – pagina **Citazioni** con `QuoteService` (`https://dummyjson.com/quotes/random`), interfaccia `Quote`, rotta, link in navbar, tre signal e card con citazione e autore in corsivo.
- **Livello 2** – nella pagina **Gatti**: signal `cronologia` con gli ultimi cinque fatti (`list-group`, `@for ... track $index`) e `computed` `lunghezzaMedia`.
- **Livello 3** – in `NasaService` il metodo `getSettimana(inizio, fine)` (parametri `start_date` ed `end_date`, risposta `Apod[]`) e nella pagina **NASA** la griglia dei sette giorni che finiscono con la data scelta (`row row-cols-1 row-cols-md-3 g-3`).
  Con `forkJoin` e sette chiamate a `getApod` consumeremmo **7 richieste** dal limite della chiave; con `start_date`/`end_date` ne basta **1**.
