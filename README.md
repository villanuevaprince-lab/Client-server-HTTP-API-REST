# Client-server HTTP e API REST

Esercizi del Modulo 04 (Full stack):

- **04.01 – Client, server, HTTP e API REST** → risposte in [`DISPENSA-04.01.md`](DISPENSA-04.01.md)
- **04.02 – Angular chiama un'API (gatti e foto NASA)** → progetto in [`api-lab/`](api-lab/), risposte in [`RISPOSTE.md`](RISPOSTE.md)

## Come avviare `api-lab` (per chi clona il repository)

I file con la chiave personale **non** sono nel repository (sono nel `.gitignore`).
Crea i due file di environment a partire dall'esempio:

```bash
cd api-lab
cp src/environments/environment.example.ts src/environments/environment.ts
cp src/environments/environment.example.ts src/environments/environment.development.ts
```

Poi apri i due file e sostituisci `DEMO_KEY` con la tua chiave personale richiesta su <https://api.nasa.gov>
(con `DEMO_KEY` il limite di richieste si esaurisce in fretta e l'API risponde `429`).

```bash
npm install
ng serve
```

In Codespaces, se compare `Blocked request. This host (...) is not allowed.`, usa
`ng serve --host 0.0.0.0 --allowed-hosts`.

L'app ha tre pagine: **Gatti** (catfact.ninja), **NASA** (APOD) e **Citazioni** (dummyjson, prova in autonomia).
