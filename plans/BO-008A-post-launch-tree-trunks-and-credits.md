# BO-008A · Post-launch Tree Trunks & Credits

**Progetto:** Isometric Bologna — Early Preview  
**Stato iniziale:** release R3 pubblicata e approvata su desktop e mobile  
**Ambiente di esecuzione:** repository locale `~/projects/isometricworld`, Node 24, Codex CLI  
**Modalità:** sviluppo e QA **locali soltanto**. Nessun accesso ai servizi remoti.

## 0. Decisioni di prodotto non negoziabili

La Early Preview è già online:

- Frontend: `https://bolognaisometrica.jacopopenazzi.it/bologna/`
- Asset: `https://tiles.bolognaisometrica.jacopopenazzi.it/`
- Release attualmente approvata e in produzione: `release/bo-early-20261121-p1-68dcf8b97751-r3/`
- VPS Hetzner, Traefik v2.11, Docker Swarm, rete `traefik-public`, Portainer; DNS Aruba.

**Non modificare la release R3, i suoi asset, i suoi hash o la configurazione dei servizi.** Il traffico Hetzner/R2 è fuori scope. Nessun lavoro su tetti generalizzati, painting AI, landmark, animazioni o espansione copertura in questo task. Il follow-up immediato sarà l'attivazione **manuale** di Umami e, poi, la preparazione di una nuova release versionata da distribuire **manualmente**.

Questo task ha due deliverable prioritari, entrambi limitati:

1. Crediti del footer con testo e link richiesti dal proprietario del sito.
2. Diagnosi e correzione degli alberi la cui chioma sembra priva di tronco nella mappa pubblicata.

Nessun nuovo file deve essere distribuito, caricato o pubblicato da Codex. È vietato eseguire SSH/scp/rsync verso il VPS, usare Docker remoto, Portainer, Cloudflare, Aruba, Umami API, creare token, fare commit/push o generare immagini con AI.

## Gate 0 · Checkpoint e provenienza

1. Leggi **prima di modificare** `docs/bo-005i-codex-handoff.md`, `docs/bologna-materials-implementation.md`, gli artefatti/checksum esistenti, il manifesto della R3 e i file interessati. Non fidarti di nomi/percorsi elencati qui se il repository effettivo differisce: riportalo.
2. Esegui localmente `nvm use 24`, `git status --short`, `git branch --show-current`, `git rev-parse HEAD`. Non cancellare né resettare modifiche preesistenti. Se il working tree non è pulito, produci una lista di file non pertinenti e non toccarli.
3. Verifica in sola lettura il manifest/checksum della R3 con `sha256sum --check --quiet manifest/sha256sums.txt` dalla directory della release. Congela una lista hash delle baseline approvate e dei file non pertinenti.
4. Isola diagnostica, nuovi render e report sotto un nuovo namespace esclusivo, per esempio `data/bo-008a-post-launch/`. Nessuna cancellazione di root precedenti e nessuna sostituzione di artefatti esistenti. Versiona i nuovi artefatti diagnostici.
5. Se non è possibile identificare senza ambiguità l'effettiva pipeline usata per generare i 140 AVIF della release R3, segnala **BLOCKED** anziché rigenerare dati a intuito.

## Gate A · Footer Credits, requisito esatto

### Testo da mostrare

> Based on [Isometric World](https://github.com/krasun/isometricworld?utm_source=chatgpt.com) by Dmytro Krasun (MIT). Bologna adaptation and procedural rendering by [Jacopo Penazzi](https://www.jacopopenazzi.it).

Usa esattamente queste parole, ordine, punteggiatura e destinazioni. **I link devono essere effettivamente cliccabili**; non stampare i caratteri Markdown nel DOM. Il link di Isometric World va mantenuto nella forma richiesta, incluso `?utm_source=chatgpt.com`; quello a Jacopo va a `https://www.jacopopenazzi.it`.

### Dove intervenire

- Individua il punto effettivo in cui sono creati i crediti HTML iniziali: probabile `web/src/components/MapPage.astro`.
- Individua il punto in cui il viewer aggiorna/ricompone i crediti dopo il caricamento dei metadati: probabile `web/src/scripts/map.ts` (`#credits`, `#video-credit`).
- Verifica gli stati **loading**, metadata error, regione errata, vista iniziale statica e viewer avviato, oltre alle viewport desktop/mobile. I crediti nuovi devono rimanere visibili anche se la risposta `world.json` fallisce.
- Evita duplicazioni del testo dopo inizializzazione, cambio stato, refresh o aggiornamento. Se necessario, usa un helper comune/con un id stabile, evitando una riscrittura invasiva del sistema crediti. Non inserire stringhe di origine non sanificate con `innerHTML`.
- Mantieni **intatti e accessibili** i crediti esistenti relativi a OSM, Comune di Bologna SIT, verde urbano, Copernicus e riferimenti di stile/immagini utilizzati; non eliminare attribuzioni di asset CC BY e CC BY-SA eventualmente applicabili. Il nuovo testo non sostituisce i crediti dei dataset e non implica che tutti gli asset siano MIT.
- Link esterni sicuri: `rel="noopener noreferrer"` se `target="_blank"`; semanticamente accessibili, focus da tastiera e contrasto adeguato. Nessun banner invasivo.
- Il credito può essere specifico della versione pubblica Bologna; non modificare i footer di altre città/regione senza motivo.

### Test minimi

Test DOM/browser con almeno questi casi:

1. HTML statico prima del caricamento: presenza di entrambi i link e testo esatto.
2. Viewer caricato: una sola occorrenza del nuovo credito, tutti gli altri crediti preservati.
3. Metadata HTTP non disponibile o errati: il nuovo credito resta disponibile.
4. Mobile, responsive, tap/keyboard; nessun overlap con controlli o attribuzioni esistenti.
5. Nessuna regressione di navigazione, deep link, zoom e pan.

## Gate B · Alberi con chioma ma senza tronco visibile

### Ipotesi tecnica da verificare prima di agire

Nel diff di BO-006P1, in `pipeline/page/renderer.ts`, il profilo Bologna aggiunge un branch di frammento simile a:

```glsl
if (bologna) {
  light = .64 + .36 * max(dot(n, sun), 0.0);
  c = mix(vec3(.23,.37,.16), vec3(.38,.51,.25), vShade) * (.98+.02*n.z);
}
```

In quel renderer chiome e tronchi risultavano costruiti come `THREE.InstancedMesh` usando lo stesso `treeMaterial`. **Ipotesi, non diagnosi certa:** la sostituzione indiscriminata di `vColor` con colori verdi potrebbe colorare anche i tronchi in verde e farli confondere con la chioma o lo sfondo. Verifica il sorgente corrente e il comportamento reale; non intervenire presumendo che questa sia l'unica causa.

### Analisi necessaria

1. Confronta un campione riproducibile di alberi apparentemente senza tronco con alberi corretti. Identifica coordinate/pixel nella finestra, tile di appartenenza, origine municipale/OSM se nota, e verifica la geometria/instancing senza cambiare i dataset.
2. Distingui:
   - tronco presente ma invisibile per colore/materiale/illuminazione;
   - tronco parzialmente occluso dalla chioma o da edificio/pavimentazione;
   - tronco non creato a causa di condizioni geometria/data;
   - trasformazione/matrice instanziata/scala/asse del cilindro errati;
   - errori di clipping, depth test o compositing ai confini della tile.
3. Confronta visualmente la stessa posa: baseline R3, nuova correzione, close-up ed eventualmente vista d'insieme. Evita deduzioni da un singolo screenshot.
4. Scegli la **correzione minima** che ripristina un tronco leggibile dove dovrebbe esserlo. Se il problema è il colore, preferisci una distinzione crown/trunk a livello di materiale/shader/attributo, senza modificare dimensioni e coordinate. Mantieni una palette di tronchi naturale, visibile ma non sproporzionata. Non forzare la visibilità di tronchi correttamente occlusi da edifici.
5. Non spostare alberi, non inventare nuove specie, non cambiare numero/centri delle chiome, footprint, altimetria degli edifici, portici, camera, CRS o copertura geografica. Qualsiasi modifica della geometria del tronco deve essere esplicitamente motivata, bounded e testata.
6. Isola il fix al profilo `bologna-early`; rendering standard e città upstream devono restare invariati.

### Criteri di accettazione

- Campione prima/dopo con almeno **6 casi problematici identificati** e **3 casi di controllo già corretti**, se disponibili; se insufficienti, documenta il numero reale senza inventarne.
- I tronchi attesi risultano distinguibili a zoom medio e ravvicinato nei casi effettivamente recuperabili, senza creare 'pali' innaturali o artefatti nei casi di occlusione.
- Nessun cambiamento dei dati municipali, delle coordinate degli alberi, del numero di chiome o della loro forma/scala non richiesto.
- Nessuna regressione visiva evidente dei materiali approvati e nessuna nuova discontinuità fra tile.
- Se il problema non si riesce a riprodurre, report **NOT_REPRODUCED** e non applicare una correzione speculativa.

## Gate C · Render isolato e regressioni

Se il fix agli alberi modifica le tile:

1. Rigenera **solo il perimetro approvato** (10 tile sorgenti Bologna, stessa camera, stessi manifest territoriali), nel namespace isolato. Nessuna rigenerazione di intere città.
2. Rigenera gli AVIF del candidato con le stesse risoluzioni/coordinate/piramide, senza copiare l'immagine AI scartata.
3. Esegui il set di test esistente: pipeline e web TypeScript, test materiali/architettura/geometria, bordi sorgenti e AVIF, output opachi/decodificabili, `git diff --check`, viewer browser desktop e mobile/touch.
4. Verifica preservation di tutte le baseline non modificate e dei 351 pin approvati BO-006P1; le modifiche **intenzionali** a sorgenti e nuovi asset devono avere una allowlist esatta e motivata. Mai aggiornare gli hash della baseline R3 per far passare i controlli.
5. Ricontrolla le height map: ci aspettiamo terreno e volumi edilizi invariati. Se la correzione al tronco interessa anche pass di altezza/depth, isola e misura l'effetto, segnala qualunque variazione fuori dagli alberi e **non dichiarare byte identity** quando non c'è.
6. Se la correzione è soltanto UI, non rigenerare inutilmente le tile e attesta con checksum la totale preservazione.
7. Produce screenshot comparativi a pose/zoom identici, con note sui limiti. Include la resa del footer nel browser prima/dopo e negli stati errore.

## Gate D · Handoff alla release e a Umami (senza deploy)

**STOP DOPO LA QA LOCALE.** Non creare, pubblicare o sostituire automaticamente una versione live. In particolare, non toccare:

- `/srv/bolognaisometrica/` sul VPS;
- servizi Portainer/Traefik o DNS Aruba;
- istanza e database Umami;
- vecchio `release/bo-early-20261121-p1-68dcf8b97751-r3/` o prefix `/releases/<R3>/`;
- Cloudflare R2 (migrazione ipotetica futura).

Dopo la review del presente task, l'operatore configurerà **manualmente** in Umami il sito `bolognaisometrica.jacopopenazzi.it`, ottenendo `PUBLIC_UMAMI_SCRIPT_URL` e `PUBLIC_UMAMI_WEBSITE_ID`. L'integrazione opzionale è già preparata da BO-005I; non riscriverla senza evidenze di problemi di compatibilità con la versione self-hosted effettiva. Il successivo task di packaging genererà **una sola nuova release versionata** che include credits, correzione alberi e Umami, mantenendo R3 come rollback. Il tile origin continuerà a essere `https://tiles.bolognaisometrica.jacopopenazzi.it` servito dal VPS, senza R2.

### Artefatti richiesti

Crea nuovi documenti dal nome chiaro, per esempio:

- `docs/bo-008a-implementation.md`: diagnosi, file modificati, decisioni e comandi;
- `docs/bo-008a-qa.json`: test, test esclusi con motivazioni, provenance e invarianti;
- `docs/bo-008a-tree-comparison.jpg`: esempi prima/dopo con coordinate dei campioni;
- `docs/bo-008a-credits-browser.png`: screenshot del footer e link;
- `docs/bo-008a-checksums.json`: pin preservati e nuovi artefatti;
- `docs/bo-008a-release-handoff.md`: esatti input/sorgenti per la futura release, TODO manuali Umami e comandi di riproduzione.

### Report finale Codex

Riporta brevemente:

- `CREDITS: PASS/FAIL`, `TREE_TRUNKS: PASS/NOT_REPRODUCED/FAIL`, `REGRESSIONS: PASS/FAIL`;
- root cause con prove, non soltanto ipotesi;
- file cambiati e artifact path, screenshot, checksum;
- test numerici superati e limitazioni;
- `HUMAN_VISUAL_ACCEPTANCE: PENDING`;
- `READY_FOR_OPERATOR_UMAMI_SETUP: YES/NO`;
- `REMOTE_ACTIONS: 0`, `DEPLOYMENT: NOT_PERFORMED`, `COMMIT: NOT_PERFORMED`.

**Stop finale:** consegna per review umana, senza promettere o eseguire il deploy.
