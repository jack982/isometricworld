# BO-005I v2 — Isometric Bologna Early Preview: preparazione locale per Codex

**Stato:** task pronto per Codex CLI. **Sostituisce integralmente** `BO-005I-public-preview-infrastructure.md` (v1) quando le istruzioni sono in conflitto.  
**Data della decisione:** 21 novembre 2026.  
**Owner dell'infrastruttura e di ogni operazione live:** operatore umano.  
**Ambito Codex:** esclusivamente repository, asset locali, build/test locali, artefatti di distribuzione e documentazione.  
**Visual gate:** BO-006P1 `ACCEPT_FOR_EARLY_PREVIEW` confermato dall'operatore. La decisione storica BO-004S rimane invariata.

## Decisioni vincolanti

- URL frontend **definitivo**: `https://bolognaisometrica.jacopopenazzi.it`.
- Host proposto per i tile R2: `https://tiles.bolognaisometrica.jacopopenazzi.it` (soggetto a verifica DNS/zone Cloudflare da parte dell'operatore).
- Frontend Astro pubblicato sul **VPS Hetzner esistente**, tramite **Traefik + stack Portainer** esistenti. **Nessuna nuova piattaforma di hosting frontend**.
- Asset AVIF e sola metadata strettamente pubblica in **R2 public bucket**; sorgenti GIS in bucket R2 **privato e opzionale post-launch**. Credenziali R2 **esclusivamente sul computer dell'operatore**.
- Analytics: **istanza Umami self-hosted già esistente**, configurata manualmente dall'operatore. Non installare una nuova istanza Umami.
- Scope di release: **Early Preview di Piazza Maggiore e dintorni**, niente BO-006P2, AI painting, fontana del Nettuno, correzioni della Torre dell'Orologio o Due Torri, nuova coverage o traffico animato.
- **Nessuna operazione infrastrutturale via Codex, neppure dopo autorizzazione:** non fare login a Cloudflare/Hetzner/Portainer/Umami, non creare bucket/token/zone/DNS, non collegarsi via SSH al VPS, non eseguire AWS CLI/rclone/wrangler su un endpoint remoto, non fare upload, non modificare stack/Traefik, non eseguire richieste che mutino servizi remoti, non effettuare deploy, non effettuare commit automaticamente. Codex prepara; l'operatore esegue ogni azione.
- Vietate credenziali e valori sensibili nei file tracciati, nei log, nei report, nei bundle web, nelle command-line registrate, nelle screenshot e nella chat. `PUBLIC_*` solo per valori **non segreti**.

## Separazione delle responsabilità

| Lavoro | Codex | Operatore |
|---|---|---|
| Audit repo / static vs SSR / preparazione build | IMPLEMENTA LOCALMENTE | Revisiona |
| Generazione release immutabile + manifest/hashes | IMPLEMENTA LOCALMENTE | Revisiona |
| Template Nginx/Compose, manuali | PREPARA FILE LOCALMENTE | Verifica/adatta |
| DNS e verifica zone Cloudflare | DOCUMENTA SOLTANTO | ESEGUE |
| R2 bucket, domain, CORS, token e upload | DOCUMENTA SOLTANTO | ESEGUE |
| Copia build su VPS, Portainer stack, Traefik, TLS | DOCUMENTA SOLTANTO | ESEGUE |
| Creazione website Umami, tracking ID, verifica eventi | PREPARA INTEGRAZIONE LOCALE, DOCUMENTA | ESEGUE |
| Test browser locale | ESEGUE LOCALMENTE | Accetta |
| Test pubblico e switch live / rollback | PREPARA CHECKLIST | ESEGUE |

Usare come manuale operativo umano il documento separato **`BO-005I-v2-manual-infrastructure-runbook.md`**. Codex può **precisarne i percorsi reali e i nomi delle variabili** dopo ispezione, ma non deve eseguire i comandi indicati nella sezione manuale.

## Gate 0 — Preserve + inspect (solo locale)

1. `nvm use 24`; verificare `git status --short`, branch, HEAD, file non tracciati e checkpoint BO-006P1. Non cancellare root dati o gli artefatti storici, non fare commit non richiesti.
2. Leggere `AGENTS.md`, `web/package.json`, `web/astro.config.*`, viewer `/bologna`, OpenSeadragon, script locali di esportazione, profilo `bologna-early`, `docs/bologna-materials-implementation.md`, credits e inventari hash.
3. Confermare se la build Astro è **statica** (preferibile) oppure richiede un server SSR. Se SSR, fermarsi con proposta motivata: non inventare una distribuzione Nginx statica inadeguata.
4. Identificare **esattamente** come i file AVIF e i manifest del viewer sono mappati in URL. Non dedurre dalla sola presenza di 140 AVIF che la release completa contenga soltanto 140 file. Preservare indici, profili, metadati, crediti, schema coordinate e geografia.
5. Inventariare il candidato render già approvato, registrando SHA-256. Non modificare la baseline `data/bo-006p1-materials/`, il paint AI né la precedente review.
6. Scrivere `docs/bo-005i-local-inventory.md` con percorsi reali, dimensioni, conteggi, differenze frontend statico/SSR e blocchi potenziali.

**STOP se** la release approvata non è ricostruibile o mancano asset indispensabili: documentare il blocco, senza usarne altri silenziosamente.

## Gate A — Production build locale e configurazione degli origin

1. Introdurre configurazione Bologna limitata, con gli esempi seguenti (adattare ai pattern del repository, documentando i nomi effettivi):
   - `PUBLIC_BOLOGNA_TILES_ORIGIN=https://tiles.bolognaisometrica.jacopopenazzi.it`
   - `PUBLIC_BOLOGNA_RELEASE_ID=bo-early-v1` (esempio; individuare ID finale univoco prima dell'upload)
   - `PUBLIC_UMAMI_SCRIPT_URL=` (vuoto nella build locale)
   - `PUBLIC_UMAMI_WEBSITE_ID=` (vuoto nella build locale)
2. Isolare configurazione di Bologna; non alterare regioni Tel Aviv/Stuttgart/Zagreb. **Non** usare la variabile di sviluppo `LOCAL_MAP_ROOT` nella release production. Testare assenza di silent fallback a un'altra regione.
3. Definire URL versionati per gli asset, es. `https://tiles.bolognaisometrica.jacopopenazzi.it/releases/<release-id>/...`. L'URL reale deve essere verificato rispetto ai file esportati, non costruito a intuito. Non puntare a `r2.dev`.
4. Garantire navigazione `/bologna`, pan, zoom, touch, deep link, caricamento di più zoom level e stato per i tile fuori estensione. Preparare pagina `/` con link o redirect esplicito a `/bologna/`; gestire correttamente trailing slash e querystring.
5. Rendere chiaro il perimetro: etichetta `Early Preview · Piazza Maggiore e dintorni`; avviso sulla copertura parziale; credits e informazioni sulle semplificazioni e sui monumenti mancanti o incompleti. Non presentare l'AI painted tile come tile geografico approvato.
6. Preparare **integratore Umami opzionale**: importare il tracking script esterno solo con URL pubblico HTTPS e website ID entrambi presenti; build priva di Umami funziona lo stesso. Eventi sobri: `map_loaded` (una volta), `map_zoom` (debounce), `share_clicked` (se esiste pulsante reale), senza coordinate personali, trails e ogni-frame events. Evitare doppie pageview. Niente credenziali Umami nel client.
7. Esportare build `web/dist` (se statica) e verificare con server HTTP statico **locale**, non `astro dev`; catturare network traces/screenshot senza file path locali o errori CORS nascosti da proxy dev.
8. Verificare JS build senza R2 disponibile usando mocked local fixture o server locale equivalente; non affermare test R2/live.

**Gate A PASS:** build produzione genuina, preview locale navigabile, endpoint R2 configurabile, metadata/crediti inclusi, Umami opzionale senza rompere il viewer. **Nessuna mutazione remota.**

## Gate B — Asset release package versionato (solo locale, dry-run)

Creare un output **nuovo e dedicato** in forma orientativa:

```text
release/bo-early-v1/
  frontend/dist/                   # build Astro statica, se verificata
  r2-public/                       # SOLO file necessari al viewer
    releases/bo-early-v1/...
  manifest/
    release.json                    # versione, origine, mappa URL, assets, SHA256, bytes, MIME, Cache-Control
    sha256sums.txt
    r2-upload-plan.md              # comandi MANUALI, non eseguiti
  operations/
    portainer-stack.template.yml
    nginx.conf                     # se serve
    MANUAL-DEPLOY.md
    MANUAL-ROLLBACK.md
```

La struttura è orientativa: preservare l'effettivo schema della pipeline e descrivere in forma esatta la corrispondenza locale/S3 URL. Versione e naming definitivi sono una scelta dell'operatore, non devono collidere con prefix già pubblicati.

1. **Nessun asset sensibile nel public root**: escludere PBF, CTC completi, DEM grezzi, GeoJSON fonti, segreti, file `.env`, report privati, screenshot diagnostici, vecchi raw AI, log, file amministrativi e metadata che non servono al viewer.
2. Manifest per ogni oggetto: percorso sorgente, key S3, URI HTTPS attesa, byte, SHA-256, MIME, cache; `image/avif` per AVIF e `application/json` per JSON; niente dati non verificati.
3. Prefix immutabile: `releases/<release-id>/...`; upload successivo avviene solo con **nuovo prefix**. AVIF con `Cache-Control: public,max-age=31536000,immutable`; JSON versionati immutabili solo se referenziati con release ID; gli eventuali alias/pointer mutabili richiedono cache breve e verifica separata.
4. Fornire manifest/comandi precisi per `aws s3 cp` per tipo di file, `aws s3 ls`, `head-object` e verifica di almeno tre download SHA-256; **non eseguire** AWS CLI contro Cloudflare.
5. Creare un template Portainer per **Docker standalone** con immagine `nginx:stable-alpine` o equivalente, bind mount read-only del dist reale sotto `/srv/bolognaisometrica/releases/<release-id>/dist`, connessione a rete Traefik **esterna con nome placeholder**, labels per router `bolognaisometrica`, servizio HTTP interno `80`, nessuna porta host aggiuntiva, TLS certificate resolver placeholder da controllare in Portainer. Se l'ambiente reale è Docker Swarm, la sintassi sarà diversa: fornire il template Swarm separato, non deployare.
6. Fornire esempio esatto `rsync` locale→VPS dell'output frontend, senza `--delete`, e comandi di verifica del contenuto; l'operatore li eseguirà personalmente.
7. Documentare rollback indipendente di frontend e R2 release: cambiare bind-mount versione frontend via Portainer, lasciare disponibili i prefix R2 vecchi, non cancellare nulla.
8. Creare checklist manuale DNS/TLS/Portainer/Umami con riferimenti ufficiali e blocchi, senza fare accessi remoti.

**Gate B PASS:** pacchetto pronto per upload e deploy **manuali**, SHA e URL mappati, zero segreti, zero comandi live eseguiti.

## Gate C — Test, handoff e stop obbligatorio

- Test pipeline/web/QA mirati; `git diff --check`; verifiche su geografia, snapshot, 140 tile AVIF se confermato, indici e credits; confronto screenshot candidate/production build.
- Manifest di verifica immutabilità delle baseline, diff delle sole modifiche previste e inventario dei file untracked.
- `docs/bo-005i-codex-handoff.md`: comandi locali eseguiti, risultati, test non eseguiti, file generati, nomi dei file/variabili esatti, dimensione upload, checksum, prerequisiti manuali che mancano.
- `docs/bo-005i-operator-values.template.md`: campi da compilare privatamente: DNS provider/nameserver, Cloudflare zone active?, R2 account ID (non da committare se non necessario), bucket pubblico, hostname tile, release ID, VPS SSH user/IP (non inserire password), rete Traefik, nome resolver, modalità Docker, Umami base URL e website ID, esito HTTP/HTTPS/CORS.
- Non creare token o trasferire file all'esterno. Non modificare DNS, VPS, R2, Umami. **Non eseguire release finale, rollback o altre azioni remote.** Fermarsi a `READY_FOR_OPERATOR_MANUAL_DEPLOYMENT` / `BLOCKED_WITH_EXACT_REASON`.

## Comando iniziale da consegnare a Codex

> Implementa soltanto Gate 0, A, B (offline) e C del task BO-005I v2. L'operatore ha scelto https://bolognaisometrica.jacopopenazzi.it, R2 per tile, VPS Hetzner con Traefik/Portainer e Umami self-hosted. Tutte le azioni su Cloudflare, DNS, bucket e upload, SSH/VPS, Portainer/Traefik e pannello Umami saranno eseguite manualmente dall'operatore: **non farle mai**, nemmeno se trovi credenziali o integrazioni disponibili. Prepara una build riproducibile, un pacchetto release isolato con checksum, template e istruzioni step-by-step. Non cambiare la geometria o il visual approvato, non toccare regioni esistenti, non fare commit. Termina fornendo output locali verificati e il manuale personalizzato con path/comandi reali.

## Fonti operative ufficiali da consultare (nessun accesso ai dashboard)

- Cloudflare R2 custom domains: https://developers.cloudflare.com/r2/buckets/public-buckets/
- Cloudflare R2 CLI: https://developers.cloudflare.com/r2/get-started/cli/
- Cloudflare R2 CORS: https://developers.cloudflare.com/r2/buckets/cors/
- Portainer Stacks: https://docs.portainer.io/user/docker/stacks/add
- Traefik Docker labels: https://doc.traefik.io/traefik/reference/routing-configuration/other-providers/docker/
- Umami sito/tracker: https://docs.umami.is/docs/add-a-website e https://docs.umami.is/docs/collect-data
