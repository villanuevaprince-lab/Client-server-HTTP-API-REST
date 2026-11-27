# Dispensa 04.01 – Client, server, HTTP e API REST: esercizi svolti

## Prova tu: client e server
- **Messaggistica** – client: mostra la chat, permette di scrivere un messaggio; server: riceve e salva il messaggio, lo consegna al destinatario. Dato non salvato sul telefono: i messaggi non ancora scaricati / la lista dei contatti completa del servizio.
- **Registro elettronico** – client: mostra voti e assenze, invia la giustificazione; server: verifica chi sei, legge i voti dal database, registra la giustificazione. Non salvato sul telefono: i voti degli altri studenti.
- **Streaming musicale** – client: riproduce il brano, mostra le playlist; server: cerca nel catalogo, controlla l'abbonamento, invia il file audio. Non salvato sul telefono: l'intero catalogo.

**Domanda (browser e database).** Il browser dovrebbe conoscere indirizzo, utente e password del database; tutto il codice del frontend è leggibile da chiunque usi la pagina, quindi chiunque potrebbe leggerli e accedere o cancellare i dati senza regole né controlli. Il backend invece custodisce le credenziali e applica regole e permessi.

## Prova tu: codici di stato
(a) `404 Not Found` · (b) `400 Bad Request` · (c) `401 Unauthorized` · (d) `500 Internal Server Error` · (e) `204 No Content` (oppure `200`).

## Prova tu: API REST per la biblioteca scolastica

| Operazione | Metodo + endpoint | Risposta |
|---|---|---|
| Elenco dei libri disponibili | `GET /api/libri?disponibile=true` | `200` + lista JSON |
| Dettaglio di un libro | `GET /api/libri/{id}` | `200` + oggetto, oppure `404` |
| Nuova prenotazione | `POST /api/prenotazioni` (body: `{"libroId": 3, "studenteId": 42}`) | `201` + prenotazione con `id` (`409` se già prenotato, `400` se dati non validi) |
| Annullamento di una prenotazione | `DELETE /api/prenotazioni/{id}` | `204`, oppure `404` |
| Prenotazioni di un libro | `GET /api/libri/{id}/prenotazioni` | `200` + lista JSON (`404` se il libro non esiste) |

## Prova tu: provare un'API
1. `curl -i https://catfact.ninja/fact` → stato `HTTP/2 200`, header `Content-Type: application/json`, body `{"fact":"...","length":NN}`.
2. Nella scheda Network, filtro Fetch/XHR: ad esempio metodo `GET`, URL `https://pokeapi.co/api/v2/pokemon/25`, stato `200`.

## Domande di verifica

1. **Registro elettronico.** Il client è l'app (o il sito) sul telefono/PC dello studente, che mostra voti e assenze; il server è il programma remoto della scuola che verifica l'identità, applica le regole e risponde; i dati stanno nel database collegato al server, non nell'app (se la disinstallo i voti restano).
2. **HTTP** (HyperText Transfer Protocol) è il protocollo testuale a richiesta e risposta del web. Richiesta: metodo, URL, header, body. Risposta: codice di stato, header, body.
3. **Senza stato:** ogni richiesta è indipendente e il server non ricorda le precedenti. Perciò il client deve allegare a ogni richiesta ciò che lo identifica (cookie o token nell'header `Authorization`).
4. **Metodi e CRUD:** `POST` crea (`POST /api/studenti`), `GET` legge (`GET /api/studenti/5`), `PUT` sostituisce per intero (`PUT /api/studenti/5`), `PATCH` modifica in parte (`PATCH /api/studenti/5`), `DELETE` cancella (`DELETE /api/studenti/5`).
5. **`PUT` vs `PATCH`:** con `PUT` si invia la risorsa completa che sostituisce quella esistente; con `PATCH` solo i campi da cambiare (es. `{"classe": "5B"}`). **401 vs 403:** `401` = non sei autenticato (manca o non vale il token, "non so chi sei"); `403` = sei autenticato ma non hai il permesso ("so chi sei, e no").
6. **API REST:** API che usa HTTP secondo convenzioni condivise: risorse identificate da URL, operazione data dal metodo, dati in JSON, codici di stato significativi. Gli endpoint usano **sostantivi al plurale** perché indicano risorse/collezioni; l'azione è già espressa dal metodo HTTP (quindi `GET /api/studenti`, non `/api/getStudenti`).
7. ```bash
   curl -X POST -H "Content-Type: application/json" -d '{"elemento": "pane"}' http://localhost:5000/api/spesa
   ```
8. L'utente clicca → il componente Angular chiama un servizio → il servizio usa `HttpClient` per inviare `GET /api/studenti` → il server Flask controlla identità e permessi → legge gli studenti dal database → risponde `200` con un JSON → `HttpClient` converte il JSON in oggetti → il componente salva i dati in un signal → il template si aggiorna e mostra la tabella.
9. **Il problema è il 500** da `GET /api/studenti`: è un errore del server (bug o guasto), mai normale. Il `404` su `/api/studenti/12` può essere normale (lo studente non esiste o è stato cancellato). Si indaga con la scheda **Network** (URL, stato, body della risposta) e con i **log** del server (stack trace).
10. `POST /api/cancellaStudente?id=5` usa un verbo nell'URL e il metodo sbagliato: l'azione è già data dal metodo. Corretto: `DELETE /api/studenti/5`, risposta `204 No Content` (o `404` se non esiste).
11. `DELETE` è **idempotente**: ripeterla più volte lascia il sistema nello stesso stato (lo studente 5 non c'è più), quindi dopo un timeout si può riprovare. `POST` no: due `POST` creano due risorse, quindi ripetere una richiesta di cui non si conosce l'esito può creare duplicati.
12. **429 Too Many Requests**. Cause: troppe richieste nel periodo, chiave condivisa (`DEMO_KEY` per IP, tutti a scuola con lo stesso IP), ricaricamenti continui. Lato client: ridurre le richieste, fare cache, non ricaricare in continuazione, riprovare dopo qualche tempo leggendo gli header (`X-RateLimit-Remaining`, `Retry-After`). Lato organizzazione: usare una chiave personale (limite molto più alto) o una chiave per gruppo, e/o passare da un backend con cache.
