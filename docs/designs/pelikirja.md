# Pelikirja — Jalkapallojoukkueen mobiili taktiikka-animaatiosovellus

*   **Author:** koskeans
*   **Status:** Proposed
*   **Date:** 2026-12-17

--------------------------------------------------------------------------------

## Overview

Pelikirja on 15-vuotiaille jalkapalloilijoille ja heidän valmentajalleen tarkoitettu julkinen mobiili verkkosovellus. Se on suunniteltu pystynäytölle ja julkaistaan staattisena sivustona GitHub Pagesissa. Sovellus kokoaa joukkueen harjoitusjaksojen teemat ja pelitaktiikat pysyvään paikkaan, jonka pelaaja voi lisätä puhelimen kotinäytölle. Jokainen taktiikka esitetään vaiheittaisena animaationa, jossa pelaajat, pallo, yksinkertaiset kenttämerkinnät (vartiointi- ja väliviivat sekä katkoviivanuolet juoksusuunnille) ja valmentajan ohjetekstit etenevät synkronoidusti.

## The Problem

Joukkueen pelitavan opettamisessa on tällä hetkellä kaksi pullonkaulaa:

1.  **Taktiikkavideot hukkuvat viestivirtaan:** Kun valmentaja jakaa pelitilannevideoita WhatsApp-ryhmään, videot hautautuvat muiden viestien alle. Pelaajat eivät palaa niihin ennen harjoituksia tai otteluita, jolloin samoja pelitapa-asioita joudutaan kertaamaan toistuvasti kentän laidalla.
2.  **Oikean esimerkin löytäminen ottelutallenteista on hidasta ja epävarmaa:** Yksi ottelu kestää 80 minuuttia, ja sen läpikäynti oikean tilanteen löytämiseksi vie valmentajalta 2–3 tuntia. Usein tallenteesta ei löydy haluttua suoritusta lainkaan, ja valmiiden piirtotyökalujen videoista puuttuvat vaiheittainen eteneminen ja synkronoitu mobiiliohjeistus.

**Proposed Solution:** Rakennetaan staattinen, koodipohjaisesti (tekoälyavusteisesti) ylläpidettävä mobiilipelikirja GitHub Pagesiin. Valmentaja kuvaa taktiikan vaiheittaisena datamäärittelynä, ja sovellus piirtää siitä pystynäytöllä luettavan, vaiheittain etenevän animaation valmentajan ohjeineen kolmessa kenttätilassa (täysi 11v11-kenttä, puolikenttä ja puhdas vihreä tausta).

## Goals

*   **Pysyvä ja löydettävä pelikirja:** Pelaaja avaa joukkueen harjoitusjakson teemat ja taktiikat suoraan puhelimen kotinäytöltä tai selaimesta ilman WhatsApp-viestihistorian selaamista.
*   **Vaiheittainen taktiikkaesitys pystynäytöllä:** Jokainen taktiikka etenee vaiheittain (manuaalisesti painikkeilla tai automaattisesti määritellyllä tauolla, oletus 2,5 s), ja valmentajan ohjeteksti näkyy samanaikaisesti omassa kiinteäkorkuisessa kaistassaan peittämättä kenttää.
*   **Kolme kenttänäkymää yhtenäisestä datasta:** Sama taktiikkamalli tukee täyttä 11v11-kenttää, puolikenttää (hyökkäys- tai puolustuspää) ja puhdasta vihreää taustaa ilman koordinaattien uudelleenkirjoittamista.
*   **Yksinkertaiset kenttämerkinnät:** Pelaajien ja pallon lisäksi animaatio tukee pelaajiin sidottuja vartiointi- ja väliviivoja sekä katkoviivanuolia juoksusuunnille.
*   **Nopea ja validoitu tekoälyavusteinen päivitys:** Valmentaja voi lisätä uuden 2–4 vaiheen taktiikan luonnollisesta tekstikuvauksesta tekoälyn avulla alle 15 minuutissa, ja testiaikainen validointi estää virheellisten koordinaattien tai tunnisteiden julkaisun.
*   **Alaikäisten tietosuoja julkisessa repossa:** Kentällä käytetään vain perinteisiä pelipaikkanumeroita `"1"`–`"11"` (tarkemmat tekniset rajaukset osiossa *Non-Functional Requirements*).

## Non-Goals

*   **Visuaalinen editori (v1):** Valmentajalle ei rakenneta vedä-ja-pudota-piirtoeditoria; taktiikat määritellään koodissa/datassa.
*   **Kirjautuminen ja pääsynhallinta:** Sovellus on tietoisesti julkinen. Vastustajien pääsyä ei rajoiteta eikä käyttäjätilejä luoda.
*   **Pelaajakohtainen seuranta ja analytiikka:** Sovellus ei kerää katselulokeja, käyttäjäanalytiikkaa eikä käytä taustapalvelinta.
*   **Offline Service Worker -välimuisti (v1):** Ensimmäinen versio on kotinäytölle lisättävä verkkosivu (Web App Manifest + iOS-kuvakkeet) ilman Service Worker -välimuistikerrosta, jotta vältetään vanhentuneiden taktiikoiden jumiutuminen iOS Safarissa.
*   **WhatsApp-esikatselukorttien staattinen esirenderöinti (v1):** Yksittäisille taktiikoille ei esirenderöidä omia Open Graph -HTML-sivuja ensimmäisessä versiossa.
*   **Vaakanäytön erikoisasettelu ja otteluvideoiden upotus:** Pystynäyttö on ensisijainen kohde, eikä raskaita videotiedostoja tallenneta repositorioon.

## Open Questions

*   Kaikki suunnittelun tässä vaiheessa tunnistetut avoimet arkkitehtuurikysymykset on ratkaistu (UI-pino: Vite + SolidJS + TypeScript; animaatiomoottori: oma riippuvuudeton `stateAt`-interpolaattori).

## Critical User Journeys (CUJs)

### CUJ 1: Pelaaja kertaa harjoitusjakson taktiikan puhelimella ennen peliä

*   **Given:** 15-vuotias pelaaja on saanut pelikirjan osoitteen kerran WhatsAppissa ja lisännyt sivun puhelimen kotinäytölle (iOS Safari tai Android Chrome, pystynäyttö).
*   **When:** Pelaaja avaa Pelikirjan kotinäytöltä, valitsee aktiivisen harjoitusjakson teeman (esim. *Korkea prässi*) ja avaa taktiikan *Kahden hyökkääjän prässi*. Pelaaja etenee vaiheesta 1 vaiheeseen 3 napauttamalla Seuraava-painiketta (tai kytkee automaattisen askelluksen päälle) ja hidastaa tarvittaessa nopeuden 0.5x-tilaan.
*   **Then:** Kenttä, fokuspelaajat (numeroitu `1`–`11`), pallo, vartiointi-/väliviivat sekä katkoviivanuolet näkyvät terävinä ja peittämättä pystynäytöllä. Valmentajan ohjeteksti päivittyy synkronoidusti omaan kiinteäkorkuiseen ohjekaistaansa joka vaiheessa ilman, että kenttä skaalautuu tai teksti peittää kenttää.

### CUJ 2: Valmentaja lisää uuden taktiikan tekoälyn avulla ja julkaisee sen

*   **Given:** Valmentajalla on paikallinen kopio `pelikirja`-repositoriosta ja olemassa oleva muodostelma-apufunktio (esim. `home-4-4-2`).
*   **When:** Valmentaja kuvaa uuden 3-vaiheisen taktiikan luonnollisella kielellä tekoälylle, joka luo uuden taktiikkatiedoston (`src/data/tactics/<id>.ts`), rekisteröi sen tiedostoon `src/data/tactics/index.ts` ja lisää sen aktiivisen harjoitusjakson teemalistaan (`src/data/themes.ts`). Valmentaja tarkistaa animaation paikallisessa esikatselussa ja puskee muutoksen GitHubiin.
*   **Then:** CI-putken tyyppitarkistus, Vitest-pohjainen Zod-skeematarkistus ja Chromium-savutesti varmistavat, ettei koordinaateissa, pelaajatunnisteissa tai renderöinnissä ole virheitä. GitHub Actions julkaisee päivitetyn sivuston GitHub Pagesiin, ja pelaajat näkevät uuden taktiikan ilman manuaalista välimuistin tyhjennystä GitHub Pagesin HTTP-välimuistin (~10 min) vanhennuttua (iOS-kotinäyttötilassa sivun uudelleenlatauksen jälkeen).

### CUJ 3: Pelaaja avaa suoran taktiikkalinkin puhelimessa

*   **Given:** Valmentaja haluaa nostaa esiin yhden yksittäisen taktiikan ja liittää suoran linkin (`#/tactic/<id>`) joukkueen viestiryhmään.
*   **When:** Pelaaja napauttaa linkkiä puhelimellaan.
*   **Then:** Sovellus avautuu GitHub Pagesin alipolusta (`/pelikirja/#/tactic/<id>`) ilman 404-virhettä suoraan kyseiseen taktiikkaan (tai palaa kotinäkymään `#/`, jos tunnistetta ei löydy), ja pelaaja voi palata yhdellä napautuksella koko pelikirjan teemavalikkoon.

## Technical Plan (Architecture)

Sovellus rakennetaan staattiseksi yksisivuiseksi verkkosovellukseksi (SPA) pinolla **Vite + SolidJS + TypeScript**, ja se julkaistaan GitHub Actions -työnkululla GitHub Pagesiin polkuun `/pelikirja/`. Arkkitehtuurin ydinperiaate on tiukka jako **deklaratiivisen taktiikkadatan**, **puhtaan deterministisen animaatiomoottorin** ja **SolidJS-pohjaisen SVG-renderöijän** välillä.

```text
+-----------------------+     +------------------------+
| Formation Helpers     |     | Tactic Modules (.ts)   |
| (home-4-4-2, ...)     |---->| (Tactic + Phases)      |
+-----------------------+     +-----------+------------+
                                          |
                     [CI / Vitest: TypeScript + Zod]
                                          |
                                          v
                              +-----------+------------+
                              | Playbook Registry &    |
                              | Themes (Playlists)     |
                              +-----------+------------+
                                          |
                                          v
  +-----------------------+   +-----------+------------+
  | Playback Controller   |-->| Pure Engine:           |
  | (SolidJS Signals +    |   | stateAt(tactic,        |
  |  rAF + Auto-Advance)  |   |   phaseIdx, progress)  |
  +-----------------------+   +-----------+------------+
                                          |
                    +---------------------+---------------------+
                    v                                           v
        +-----------+------------+                  +-----------+------------+
        | Inline SVG Pitch       |                  | Docked HTML UI         |
        | (68x105m viewBox:      |                  | - Top Bar              |
        |  full | half | plain)  |                  | - Fixed Callout Band   |
        | - Players & Ball       |                  | - Step/Play Controls   |
        | - Marking/Gap Lines    |                  +------------------------+
        | - Dashed Run Arrows    |
        +------------------------+
```

### 1. Yhtenäinen metrikoordinaatisto ja kolme kenttätilaa

Kaikki taktiikkadata määritellään yhdessä kanonisessa metrikoordinaatistossa, joka vastaa FIFA:n täysimittaista kenttää pystyasennossa:
*   **Koordinaattiavaruus:** `Point = { x: number; y: number }`, missä `x ∈ [0, 68]` (vasemmalta oikealle) ja `y ∈ [0, 105]` (ylhäältä alas).
*   **Hyökkäyssuunta:** Oma joukkue hyökkää aina ylöspäin kohti päätyä `y = 0`.
*   **`CameraBox`:** `{ x: number; y: number; width: number; height: number }` (metreinä).
*   **Kolme kenttätilaa pelkkinä kamerarajauksina (`getPitchViewBox(mode, halfSide?, cameraBox?): CameraBox`):**
    *   `full`: `{ x: 0, y: 0, width: 68, height: 105 }`, kaikki kenttäviivat näkyvissä.
    *   `half`: `halfSide: "attack"` (oletus) → `{ x: 0, y: 0, width: 68, height: 56 }`; `halfSide: "defend"` → `{ x: 0, y: 49, width: 68, height: 56 }`. Puolikentän viivat näkyvissä.
    *   `plain`: käyttää taktiikan valinnaista `cameraBox`-rajausta tai oletusta `{ x: 0, y: 0, width: 68, height: 68 }`, ja kenttäviivojen `<g>`-kerros piilotetaan (puhdas vihreä tausta). `cameraBox` jätetään huomiotta `full`- ja `half`-tiloissa.

Näin muodostelma-apufunktioita ja pelaajien välimatkoja voidaan käyttää samoilla metriarvoilla kaikissa kolmessa näkymässä ilman mittasuhteiden vääristymistä eri puhelinmalleilla.

### 2. Deklaratiivinen taktiikkaskeema ja testiaikainen Zod-validointi

Taktiikat kirjoitetaan tyypitettyinä TypeScript-moduuleina (`src/data/tactics/*.ts`) ja rekisteröidään eksplisiittisesti tiedostossa `src/data/tactics/index.ts`. Koska kaikki taktiikat ovat staattisia käännösaikaisia moduuleja ilman ulkoista ajonaikaista syötettä, **`zod` pidetään `devDependencies`-riippuvuutena** ja validointi ajetaan Vitest-testeissä / CI-putkessa (ei pelaajan selaimessa).

Keskeiset tietotyypit ja tarkat oletusarvot:
*   **`Tactic`:** `{ id: string; title: string; pitchMode: "full" | "half" | "plain"; halfSide?: "attack" | "defend"; cameraBox?: CameraBox; players: PlayerEntity[]; phases: Phase[] }`. (`title` max 50 merkkiä.)
*   **Muodostelma-apufunktiot (`src/data/formations.ts`):** Tavalliset TypeScript-funktiot (esim. `createFormation("home-4-4-2", { overrides?, include?, exclude? }): PlayerEntity[]`), jotka palauttavat suoraan valmiin `PlayerEntity[]`-listan. Erillistä skeematason periytymistä tai rekisterin yhdistämiskerrosta ei tarvita.
*   **`PlayerEntity`:** `{ id: string; team: "home" | "away"; label: string; start: Point; focus?: boolean }`. `label` sallii Zod-skeemassa vain perinteiset pelipaikkanumerot `"1"`–`"11"` (`/^(?:[1-9]|1[01])$/`), mikä estää oikeiden nimien päätymisen julkiseen repositorioon. Ei-fokuspelaajat himmennetään.
*   **`Phase`:**
    *   `id: string`, `title: string` (max 50 merkkiä), `instruction: string` (max 160 merkkiä).
    *   `durationMs?: number` (oletus `1800`), `autoAdvanceDelayMs?: number` (oletus `2500`).
    *   `moves: Record<string, { to: Point; via?: Point }>` (oletuskäyrä `easeInOutQuad`). Jos pelaajaa ei mainita vaiheessa (tai `moves` on tyhjä, esim. aloitusasetelma vaiheessa 0), pelaaja pysyy edellisen vaiheen sijainnissaan ilman tahattomia sijaintihyppyjä `durationMs`-keston ajan.
    *   `ball: BallSpec` (pakollinen joka vaiheessa):
        *   `{ type: "attached"; playerId: string; offset?: Point }` (oletus `offset: { x: 0, y: -1.2 }`).
        *   `{ type: "inFlight"; from: Point | { playerId: string }; to: Point | { playerId: string }; via?: Point }`.
    *   `annotations?: AnnotationSpec[]`:
        *   `{ type: "marking"; fromPlayerId: string; toPlayerId: string }` — vartiointiviiva kahden pelaajan välillä.
        *   `{ type: "gap"; playerAId: string; playerBId: string; label?: string }` — välin sulkemisen viiva kahden oman pelaajan välillä (`label` piirretään viivan keskipisteeseen).
        *   `{ type: "runArrow"; from: Point | { playerId: string }; to: Point; via?: Point }` — katkoviiva + nuolenpää juoksusuunnalle.
*   **Zod-ristiviittaukset ja `viewBox`-rajat:** Validointi varmistaa, että (1) `phases.length >= 1`, (2) jokainen viitattu `playerId` löytyy `tactic.players`-listasta, (3) kaikki koordinaatit pysyvät kentän rajoissa `[0..68, 0..105]`, (4) fokuspelaajat, pallo ja merkinnät pysyvät taktiikan aktiivisen `viewBox`-rajauksen sisällä, ja (5) jokainen `ThemePlaylist.tacticIds`-viittaus löytyy `TACTICS_BY_ID`-rekisteristä ilman duplikaattitunnisteita.
*   **`ThemePlaylist` (`src/data/themes.ts`):** `{ id: string; title: string; status: "active" | "archived"; tacticIds: string[] }`. Taktiikat ovat itsenäisiä entiteettejä ja teemat viittaavat niihin tunnisteilla, jolloin teemojen järjestely ei riko suoria linkkejä.

### 3. Deterministinen animaatiomoottori (`stateAt`) ja SolidJS-tilakone

Animaatio lasketaan täysin puhtaalla funktiolla ilman DOM-riippuvuuksia:
*   **`stateAt(tactic: Tactic, phaseIndex: number, progress: number): FrameState`:**
    *   `FrameState = { phaseIndex: number; progress: number; players: Record<string, { x: number; y: number; team: "home" | "away"; label: string; focus: boolean }>; ball: Point; annotations: ResolvedAnnotation[] }`, jossa `ResolvedAnnotation` palauttaa joko `{ type: "marking" | "gap"; from: Point; to: Point; label?: string }` tai `{ type: "runArrow"; from: Point; to: Point; via?: Point }`.
    *   Rajojen ulkopuolinen `phaseIndex` rajataan välille `[0, phases.length - 1]` ja `progress` välille `[0, 1]` (clamp).
    *   `easeInOutQuad` sovelletaan `progress`-arvoon ennen lineaarista tai kvadraattista Bézier-interpolaatiota (`via`).
    *   **Samanaikaisen liikkeen ajoitussäännöt:** `inFlight.from` ja `runArrow.from` (kun `{ playerId }`) ratkaistaan vaiheen alun sijainnista (`progress = 0`); `inFlight.to` ratkaistaan vaiheen lopun sijainnista (`progress = 1`, eli ennakoiva syöttö juoksulinjalle); `attached`-pallo sekä `marking`- ja `gap`-merkinnät seuraavat pelaajien reaaliaikaista interpoloitua sijaintia arvolla `progress`.
*   **SolidJS-toistokontrolleri (`createPlaybackController`):**
    *   Oletustilat taktiikan avautuessa: `phaseIndex = 0`, `progress = 0`, `isPlaying = false`, `autoAdvance = false`, `speed = 1`.
    *   Siirtymäsäännöt: `nextPhase()` siirtyy vaiheeseen `phaseIndex + 1` (jos ei viimeinen), nollaa `progress = 0` ja käynnistää toiston (`isPlaying = true`); `prevPhase()` kelaa nykyisen vaiheen alkuun (`progress = 0`), jos `progress > 0.15`, ja muuten siirtyy vaiheeseen `phaseIndex - 1` (`progress = 0`); `togglePlay()` käynnistää nykyisen vaiheen uudelleen kohdasta `0`, jos `progress === 1`. Automaattitilassa (`autoAdvance = true`) vaiheen loputtua odotetaan `autoAdvanceDelayMs` ja edetään seuraavaan vaiheeseen (viimeisen vaiheen lopussa toisto pysähtyy).
    *   `TacticPlayerView` kiinnitetään `<Show when={tactic()} keyed>` -lohkon sisään, jolloin taktiikan vaihto nollaa tilakoneen automaattisesti.
    *   `PitchCanvas.tsx` iteroi staattisen `tactic.players`-listan (`<For each={props.tactic.players}>`) ja lukee kunkin pelaajan sijainnin reaktiivisesti `frame().players[player.id]`-kautta, jotta SolidJS ei luo SVG-solmuja uudelleen joka ruudulla. Tavoitteena on 60 fps:n päivitysnopeus keskitason mobiililaitteilla (varmistetaan kohdelaitteilla).

### 4. Pystynäytön asettelu ja eristetty kehitystilan koordinaattiapu

*   **Korkeusbudjetti (`100dvh`):** Näkymä täyttää mobiiliselaimen dynaamisen korkeuden (`100dvh`) huomioiden iOS:n turva-alueet (`env(safe-area-inset-top)`, `env(safe-area-inset-bottom)`):
    1.  **Yläpalkki:** Paluu teemavalikkoon, taktiikan nimi, vaihelaskuri (`Vaihe 2 / 3`) ja kehitystilassa (`import.meta.env.DEV`) ruudukon kytkinpainike.
    2.  **SVG-kenttäalue:** Joustava keskialue (`flex: 1; min-height: 0`), jossa SVG skaalautuu keskitetysti peittämättä muuta käyttöliittymää.
    3.  **Kiinteäkorkuinen ohjekaista (`CalloutBand`):** Kiinteä korkeus (`height: 6.5rem; overflow-y: auto`), jotta eri pituiset ohjetekstit eivät aiheuta SVG-kentän koon muuttumista vaiheiden välillä.
    4.  **Alapalkin ohjaimet (`PlaybackControls`):** Alareunaan sijoitetut viisi painiketta: Edellinen vaihe, Toista/Tauko, Seuraava vaihe, Automaattinen askellus -kytkin ja Nopeus (`0.5x` / `1x`).
*   **Eristetty kehitystilan koordinaattiapu (`src/components/DevCoordGrid.tsx`):** Renderöidään vain kun `import.meta.env.DEV` on tosi ja käyttäjä aktivoi sen yläpalkin painikkeesta. Muuntaa osoitinsijainnin metrikoordinaateiksi funktiolla `svg.getScreenCTM().inverse()` (pyöristys 1 desimaaliin) ja kopioi leikepöydälle muodossa `{ x: 34.0, y: 22.5 }`. Jää pois tuotantokäännöksestä.

### 5. Reititys, kotinäyttöasennus ja GitHub Pages -julkaisu

*   **Alipolku ja reititys:** Vite konfiguroidaan peruspolulle `base: "/pelikirja/"`. Sovellus käyttää hash-reititystä kahdella polulla: `#/` (teemavalikko) ja `#/tactic/<id>` (taktiikkanäkymä; tuntematon tunniste ohjautuu kotinäkymään `#/` ilman virhettä).
*   **Kotinäyttöasennus (ei Service Workeria v1:ssä):** `public/manifest.webmanifest` määrittää `start_url: "/pelikirja/"`, `scope: "/pelikirja/"`, `display: "standalone"`, `orientation: "portrait"` ja `/pelikirja/icons/...`-polut. `index.html` käyttää suhteellisia polkuja (`./manifest.webmanifest`, `./icons/apple-touch-icon.png`) ja iOS/Android-metatageja. Service Worker jätetään pois v1:stä; päivitykset tulevat voimaan ilman manuaalista välimuistin tyhjennystä GitHub Pagesin HTTP-välimuistin (~10 min) vanhennuttua.

## Alternatives Considered

### Alternative A: Valmiiden taktiikkavideoiden tai GIFien kokoaminen staattiselle sivustolle (ilman animaatiomoottoria)

*   **Pros:** Ei oman animaatiomoottorin tai koordinaattiskeeman rakentamista; yksinkertaisin mahdollinen tekninen toteutus.
*   **Cons:** 80 minuutin otteluvideoista oikean esimerkin etsiminen kestää 2–3 tuntia eikä täydellistä suoritusta usein löydy. Tavalliset videot ja piirtotyökalujen vientitiedostot eivät tue vaiheittaista askellusta, synkronoitua ohjekaistaa eivätkä mukaudu pystynäytölle.
*   **Reason for Rejection:** Rejected by author: otteluvideoiden etsintä on liian hidasta eikä video tarjoa vaiheittaista etenemistä ja synkronoituja ohjeita pystynäytölle.

### Alternative B: Avoimen lähdekoodin taktiikkataulut (esim. Fabric.js-editorit) tai seurantaformaatit (Kloppy / StatsBomb)

*   **Pros:** Valmiita kenttäpiirroksia tai standardoituja urheiludataformaatteja.
*   **Cons:** Avoimen lähdekoodin taktiikkataulut on rakennettu interaktiivisen piirtoeditorin ympärille (joka on v1:n ulkopuolella), ja seurantaformaatit on suunniteltu ottelujen jälkianalyysiin, eivät tiiviiksi pelikirjaksi.
*   **Reason for Rejection:** Rejected by author: tuo tarpeetonta editorin tai analytiikan monimutkaisuutta verrattuna pieneen, tarkoitukseen suunniteltuun Zod-skeemaan ja ~30 rivin SVG-kenttään.

### Alternative C: React / Preact tai puhdas TypeScript ilman UI-kirjastoa (SolidJS:n sijaan)

*   **Pros:** Reactilla on laajin ekosysteemi ja runsaasti koulutusdataa tekoälyavusteiseen kehitykseen; puhtaalla TypeScriptillä on nolla kehysriippuvuutta.
*   **Cons:** Reactin ajonaikainen paketti on suurempi (~45 kB min+gzip) ja 60 fps -SVG-animaatiot vaativat varovaisuutta uudelleenrenderöintien välttämiseksi. Puhdas TypeScript tekee käyttöliittymätilan (valikot, ohjaimet, koordinaattiapu) käsin hallinnasta virhealtista.
*   **Reason for Rejection:** Rejected by author: SolidJS valittiin pienen pakettikoon (~7 kB min+gzip) ja suoran signaalipohjaisen SVG-päivityksen (ilman virtuaalista DOMia) vuoksi.

### Alternative D: GSAP-animaatiokirjasto tai pelkkä CSS / SVG SMIL (`stateAt`-interpolaattorin sijaan)

*   **Pros:** GSAP tarjoaa valmiit kaarevat reitit ja hidastuksen; CSS/SMIL ei vaadi omaa animaatiologiikkaa.
*   **Cons:** CSS/SMIL rikkoo 22 pelaajan, pallon, hidastuksen, taaksepäin kelauksen ja ohjetekstien synkronoinnin erityisesti iOS Safarissa. GSAP tuo ulkoisen lisenssirajoituksen, lisäpakettikoon ja imperatiivisen DOM-mutaation SolidJS:n rinnalle.
*   **Reason for Rejection:** Rejected by author: oma riippuvuudeton `stateAt`-funktio on yksinkertainen (~120–150 riviä), selainriippumattomasti yksikkötestattavissa ja toimii suoraan SolidJS:n signaalien kanssa.

### Alternative E: HTML5 Canvas inline-SVG:n sijaan

*   **Pros:** Korkea suorituskyky tuhansille liikkuville partikkeleille.
*   **Cons:** Vaatii manuaalisen Retina-DPI-skaalauksen, monimutkaisemman tekstin- ja nuoltenpiirron sekä vaikeuttaa automaattista DOM/SVG-savutestausta.
*   **Reason for Rejection:** Rejected by author: ~22 pelaajalle ja kenttämerkinnöille inline-SVG skaalautuu terävästi Retina-näytöillä ja tukee kolmea kenttätilaa suoraan `viewBox`-rajauksella.

### Alternative F: Täysi offline Service Worker -PWA ja staattisesti esirenderöidyt WhatsApp-linkkikortit (v1:ssä)

*   **Pros:** Toimii täysin ilman verkkoyhteyttä ja näyttää taktiikkakohtaisen esikatselukortin WhatsAppissa.
*   **Cons:** GitHub Pagesin 10 minuutin välimuisti + iOS Safarin kotinäyttö-PWA:n päivitysviiveet luovat riskin, että pelaajat näkevät vanhentuneen taktiikan ottelupäivänä. SSG-esirenderöinti jokaiselle taktiikalle kasvattaa käännösputken monimutkaisuutta.
*   **Reason for Rejection:** Rejected by author: v1 pidetään kotinäytölle lisättävänä verkkosivuna ilman Service Workeria ja yksinkertaisella hash-reitityksellä; offline-kerros ja esikatselukortit arvioidaan vasta käytännön kokemusten jälkeen.

--------------------------------------------------------------------------------

## Non-Functional Requirements

*   **Tietosuoja (alaikäiset julkisessa repositoriossa):** Repositorio ja sivusto ovat julkisia. Zod-skeema pakottaa `PlayerEntity.label`-kentän pelipaikkanumeroihin `"1"`–`"11"` (`/^(?:[1-9]|1[01])$/`). Oikeita nimiä, henkilökohtaisten pelinumeroiden yhdistämistä nimiin tai tarkkoja otteluaikatauluja ei sallita koodissa, taktiikkadatassa eikä commit-viesteissä.
*   **Suorituskyky ja pakettikoko:** Koko tuotantopaketin (`dist/`) koko pidetään alle 2 Mt:ssa (`< 2097152` tavua; SolidJS + SVG-vektorit, `zod` vain kehitysriippuvuutena, ei video- tai raskaita bittikarttatiedostoja). Animaatioiden suorituskykytavoite on 60 fps keskitason mobiililaitteilla pystyasennossa.
*   **Laadunvarmistus ilman analytiikkaa (CI-portti):** Jokainen pull request ja push `main`-haaraan ajaa automaattisesti: (1) TypeScript-tyyppitarkistuksen, (2) Vitest-yksikkö- ja skeematestit (Zod-validointi, ristiviittaukset, `viewBox`-rajat, kaikkien taktiikoiden `stateAt` non-`NaN`-tarkistus, ≥ 85 % haarakattavuus puhtaille `geometry.ts`- ja `stateAt.ts`-moduuleille), (3) tuotantokäännöksen ja `< 2 Mt`-kokotarkistuksen, sekä (4) Chromium-Playwright-savutestin pystykokoluokissa `390×844` ja `375×667`.
*   **Julkaisu ja palautus (Rollback):** Julkaisu tapahtuu GitHub Actionsilla `main`-haarasta GitHub Pagesiin. Virheellinen muutos perutaan `git revert` -komennolla ja uudelleenjulkaisulla; korjattu versio päivittyy pelaajille GitHub Pagesin HTTP-välimuistin (~10 min) vanhennuttua (iOS-kotinäyttötilassa uudelleenlatauksen jälkeen).

## Risks & Mitigations

*   **Riski 1: Heikko tai puuttuva verkkoyhteys kentän laidalla (ei Service Workeria v1:ssä).**
    *   *Lievennys:* Pelikirja on tarkoitettu ensisijaisesti kertaamiseen kotona/matkalla ennen harjoituksia. Jos yhteys puuttuu avattaessa, selaimen vakiovirhe osoittaa yhteysongelman; jos kentän laidan offline-käyttö osoittautuu tarpeelliseksi, lisätään v2:ssa `vite-plugin-pwa` `network-first`-strategialla.
*   **Riski 2: Vanhentunut tai virheellinen suora linkki (`#/tactic/<id>`).**
    *   *Lievennys:* Reititin tarkistaa tunnisteen `TACTICS_BY_ID`-rekisteristä ja ohjaa tuntemattoman tunnisteen kotinäkymään `#/` ilman virhesivua. Taktiikkatunnisteita ei nimetä uudelleen julkaisun jälkeen.
*   **Riski 3: Tekoälyavusteisesti tuotetun taktiikan semanttiset virheet (esim. pelaajat päällekkäin tai epäselvä ohje).**
    *   *Lievennys:* Zod tarkistaa rakenteen, tunnisteet, tekstipituudet ja aktiivisen `viewBox`-rajauksen automaattisesti, ja valmentaja tarkistaa jokaisen uuden taktiikan paikallisessa esikatselussa (`npm run dev`) ennen pushia.
*   **Riski 4: Taktiikkamäärän kasvu usean kauden aikana.**
    *   *Lievennys:* Yksi taktiikkamoduuli on ~1–2 kt tekstiä, joten 50 taktiikkaa pysyy helposti alle 200 kt:n. Jos määrä ylittää ~50 taktiikkaa, otetaan käyttöön dynaaminen moduulilataus (`import()`).
*   **Riski 5: Alaikäisen nimen vahinkocommit julkiseen repositorioon.**
    *   *Lievennys:* Zod-regex estää nimet `PlayerEntity.label`-kentässä CI:ssä. Jos henkilötieto päätyy muuhun kenttään tai commit-viestiin, historia puhdistetaan `git filter-repo` -työkalulla ja pakotetulla pushilla (`git revert` ei riitä, koska se jättää alkuperäisen commitin historiaan).

## Future Improvements

*   **Offline Service Worker (`vite-plugin-pwa`):** Lisätään vain, jos kentän laidalla ilmenee todellisia verkkokatkoksia; toteutetaan tällöin `network-first`-strategialla ja näkyvällä päivityspainikkeella.
*   **WhatsApp-esikatselukortit (SSG):** Jos yksittäisten taktiikkalinkkien jakaminen osoittautuu tärkeimmäksi tavaksi ohjata pelaajia, lisätään staattinen HTML-esirenderöinti Open Graph -metatiedoilla per taktiikka.
*   **Selainpohjainen koordinaattieditori (v2):** Jos koodipohjainen ja tekoälyavusteinen kirjoittaminen ei riitä myöhemmin, sama deklaratiivinen datamalli mahdollistaa vedä-ja-pudota-editorin rakentamisen päälle ilman vanhojen taktiikoiden muokkaamista.

--------------------------------------------------------------------------------

## Detailed Implementation Plan

Toteutus jaetaan viiteen peräkkäiseen vaiheeseen tyhjässä `pelikirja`-repositoriossa. Jokaisen vaiheen lopussa koodikanta on käännettävä ja tarkistettava.

### Phase 1: Projektirunko ja konfiguraatio

#### 1. `package.json` & `package-lock.json` (Create)
*   **Type / Scope:** Projektikonfiguraatio ja lukitustiedosto
*   **Proposed Changes:** Asettaa `"type": "module"`, tuotantoriippuvuudeksi vain `solid-js`, kehitysriippuvuuksiksi `zod`, `vite`, `vite-plugin-solid`, `typescript`, `vitest`, `@vitest/coverage-v8` ja `@playwright/test`. Määrittelee skriptit: `"dev": "vite"`, `"build": "vite build"`, `"preview": "vite preview"`, `"typecheck": "tsc --noEmit"`, `"test": "vitest run --coverage"`, `"test:e2e": "playwright test"`. `package-lock.json` lukitsee versiot `npm ci`:tä varten.

#### 2. `tsconfig.json` & `.gitignore` (Create)
*   **Type / Scope:** TypeScript-konfiguraatio ja git-ohituslista
*   **Proposed Changes:** `tsconfig.json` asettaa `target: "ES2022"`, `module: "ESNext"`, `moduleResolution: "bundler"`, `strict: true`, `noEmit: true`, `jsx: "preserve"`, `jsxImportSource: "solid-js"`, `types: ["vite/client"]` (jotta `import.meta.env.DEV` kääntyy `tsc --noEmit` -ajossa) ja `include: ["src", "tests", "vite.config.ts", "vitest.config.ts"]` (jolloin `tsc --noEmit` löytää syötetiedostot jo Phase 1:ssä). `.gitignore` sulkee pois `node_modules/`, `dist/`, `coverage/`, `playwright-report/` ja `test-results/`.

#### 3. `vite.config.ts` (Create)
*   **Type / Scope:** Build-konfiguraatio
*   **Proposed Changes:** Ottaa käyttöön `vite-plugin-solid`-laajennuksen ja lukitsee peruspolun `base: "/pelikirja/"`, jotta kaikki staattiset tiedostot latautuvat GitHub Pagesin alipolussa.

#### 4. `vitest.config.ts` (Create)
*   **Type / Scope:** Yksikkötesti- ja kattavuuskonfiguraatio
*   **Proposed Changes:** Ajaa `tests/unit/**/*.test.ts` Node-ympäristössä ja konfiguroi `coverage: { provider: "v8", include: ["src/engine/geometry.ts", "src/engine/stateAt.ts"], thresholds: { branches: 85 } }`.

#### 5. `index.html`, `public/manifest.webmanifest`, `public/icons/icon-192.png`, `public/icons/icon-512.png`, `public/icons/apple-touch-icon.png` (Create)
*   **Type / Scope:** HTML-pohja, kotinäyttömanifesti ja staattiset kuvakkeet
*   **Proposed Changes:** `index.html` sisältää `viewport-fit=cover`, `<link rel="manifest" href="./manifest.webmanifest">`, `<link rel="apple-touch-icon" href="./icons/apple-touch-icon.png">`, `mobile-web-app-capable`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style`, `#root`-kiinnityskohdan ja `<script type="module" src="/src/main.tsx"></script>`. `manifest.webmanifest` käyttää `/pelikirja/`-alkuisia `start_url`-, `scope`- ja kuvakepolkuja (`icon-192.png` 192×192, `icon-512.png` 512×512). `apple-touch-icon.png` on 180×180; kaikki kolme PNG-kuvaketta luodaan tilapäisellä riippuvuudettomalla Node-skriptillä ja tallennetaan staattisesti `public/icons/`-kansioon.

*   **Phase 1 Checkpoint:** `npm ci && npm run typecheck`

---

### Phase 2: Geometria, skeema, muodostelma-apufunktiot ja esimerkkitaktiikka

#### 6. `src/engine/geometry.ts` (Create)
*   **Type / Scope:** Puhdas geometria- ja kameramoduuli
*   **Proposed Changes:** Toteuttaa `easeInOutQuad`, lineaarisen ja kvadraattisen Bézier-interpolaation sekä `getPitchViewBox(mode, halfSide?, cameraBox?): CameraBox` (luodaan ennen skeemaa, jotta `src/schema/tactic.ts` käyttää samaa `getPitchViewBox`-toteutusta).

#### 7. `src/schema/tactic.ts` (Create)
*   **Type / Scope:** Tietotyypit ja Zod-validointiskeemat (vain testiaikaan)
*   **Proposed Changes:** Vie TypeScript-tyypit ja Zod-skeemat: `Point`, `CameraBox`, `PitchMode`, `PlayerEntity` (`start: Point`, `label` regex `/^(?:[1-9]|1[01])$/`), `MoveSpec`, `BallSpec` (`attached` oletusoffsetilla `{ x: 0, y: -1.2 }` tai `inFlight`), `AnnotationSpec` (`marking`, `gap`, `runArrow`), `Phase` (`title ≤ 50`, `instruction ≤ 160`, `durationMs` oletus `1800`, `autoAdvanceDelayMs` oletus `2500`), `Tactic` (`phases.length >= 1`) ja `ThemePlaylist`. `superRefine`-tarkistukset tuovat `getPitchViewBox`-funktion tiedostosta `src/engine/geometry.ts` ja validoivat kaikki `playerId`-viittaukset, kenttärajat `[0..68, 0..105]` sekä fokuspelaajien, pallon ja merkintöjen pysymisen aktiivisen `viewBox`-rajauksen sisällä.

#### 8. `src/data/formations.ts` (Create)
*   **Type / Scope:** Muodostelma-apufunktiot
*   **Proposed Changes:** Toteuttaa `createFormation(presetId, options)` -funktion (`home-4-4-2`, `away-4-4-2`) pelipaikkanumeroilla `"1"`–`"11"` ja tunnisteilla `home-1`..`home-11` / `away-1`..`away-11` sekä tuen `overrides?: Record<string, Partial<PlayerEntity>>`, `include?: string[]` ja `exclude?: string[]` -valinnoille.

#### 9. `src/data/tactics/front-two-press.ts`, `src/data/tactics/index.ts` & `src/data/themes.ts` (Create)
*   **Type / Scope:** Referenssitaktiikka, taktiikkarekisteri ja teemalistat
*   **Proposed Changes:** `front-two-press.ts` määrittää 3-vaiheisen `half` (`halfSide: "attack"`) -esimerkkitaktiikan (*Kahden hyökkääjän prässi*) hyödyntäen `home-4-4-2`- ja `away-4-4-2`-pohjia, fokuspelaajia, `attached` → `inFlight` -siirtymää, `gap`- ja `marking`-viivoja sekä katkoviivaista `runArrow`-nuolta. `tactics/index.ts` tuo taktiikkamoduulit eksplisiittisesti ja vie `TACTICS_BY_ID`-hakemiston (ilman ajonaikaista `zod`-kutsua). `themes.ts` määrittää aktiivisen harjoitusjakson teeman pysyvällä taktiikkatunnisteella (`status: "active" | "archived"`).

*   **Phase 2 Checkpoint:** `npm run typecheck`

---

### Phase 3: Puhdas animaatiomoottori ja Vitest-testit

#### 10. `src/engine/stateAt.ts` (Create)
*   **Type / Scope:** Puhdas deterministinen animaatiomoottori
*   **Proposed Changes:** Toteuttaa funktion `stateAt(tactic, phaseIndex, progress): FrameState` osion *Technical Plan §3* ajoitussääntöjen ja clamp-käsittelyn mukaisesti.

#### 11. `tests/unit/stateAt.test.ts` & `tests/unit/tactics.validation.test.ts` (Create)
*   **Type / Scope:** Yksikkö- ja skeematestit (Vitest)
*   **Proposed Changes:** `stateAt.test.ts` testaa lineaarisen/Bézier-interpolaation, monivaiheiset sijainnit, tyhjän `moves`-vaiheen, pallon `attached`/`inFlight`-ajoituksen (`progress = 0` vs `1`), merkintöjen päätepisteet, clamp-rajat ja `getPitchViewBox`-tilat (`full`, `half` attack/defend, `plain`). `tactics.validation.test.ts` ajaa Zod-validoinnin kaikille `TACTICS_BY_ID`-taktiikoille ja `themes.ts`-ristiviittauksille (ilmoittaen epäonnistuneen taktiikan ID:n ja Zod-polun), varmistaa ettei `stateAt` tuota `NaN`-arvoja missään taktiikassa/vaiheessa (`progress = 0, 0.5, 1`), ja testaa Zod-hylkäystapaukset (tuntematon `playerId`, väärä `label` kuten oikea nimi, `viewBox`-ylitys).

*   **Phase 3 Checkpoint:** `npm run typecheck && npm test`

---

### Phase 4: Reititin, SolidJS-käyttöliittymä ja tyylit

#### 12. `src/engine/playback.ts` (Create)
*   **Type / Scope:** SolidJS-toistokontrolleri
*   **Proposed Changes:** Toteuttaa `createPlaybackController(tactic)`-funktion: signaalit (`phaseIndex`, `progress`, `isPlaying`, `autoAdvance`, `speed`), `requestAnimationFrame`-silmukka, osion *Technical Plan §3* siirtymäsäännöt (`nextPhase`, `prevPhase`, `togglePlay`) ja viiveajastimen siivous (`onCleanup`).

#### 13. `src/router.ts` (Create)
*   **Type / Scope:** Hash-reititin
*   **Proposed Changes:** Kuuntelee `hashchange`-tapahtumaa ja jäsentää polut `""` / `"#/"` ja `"#/tactic/<id>"` signaaliksi; tuntematon tunniste ohjautuu kotinäkymään (`#/`) ilman virhettä.

#### 14. `src/components/PitchCanvas.tsx` & `src/components/DevCoordGrid.tsx` (Create)
*   **Type / Scope:** Inline-SVG-kenttäkomponentti ja eristetty kehitystilan koordinaattiapu
*   **Proposed Changes:** `PitchCanvas.tsx` piirtää metrimitoitetun SVG-kentän (`data-testid="pitch-svg"`, 2 m visuaalinen ulkomarginaali `viewBox`-rajaukseen jotta sivurajapelaajat eivät leikkaudu), nuolenpäämäärittelyn (`<defs><marker>`), merkinnät (`marking`, `gap` keskipisteen tekstineen, katkoviivainen `runArrow`), pelaajat (`<For each={props.tactic.players}>` lukien sijainnit `frame().players[p.id]`-kautta) ja pallon. `DevCoordGrid.tsx` renderöidään vain kun `import.meta.env.DEV` ja kytkin on päällä; käyttää `svg.getScreenCTM().inverse()` -muunnosta ja kopioi `{ x, y }` -koordinaatit leikepöydälle.

#### 15. `src/components/CalloutBand.tsx` & `src/components/PlaybackControls.tsx` (Create)
*   **Type / Scope:** Kiinteäkorkuinen ohjekaista ja alareunan ohjauspalkki
*   **Proposed Changes:** `CalloutBand.tsx` näyttää vaiheen otsikon, numeron ja ohjetekstin kiinteäkorkuisessa vieritettävässä kaistassa (`data-testid="callout-band"`). `PlaybackControls.tsx` sijoittaa alareunaan viisi painiketta (`data-testid`-attribuutein): Edellinen, Toista/Tauko, Seuraava, Automaattinen askellus ja Nopeus (`0.5x` / `1x`).

#### 16. `src/components/ThemeListView.tsx` & `src/components/TacticPlayerView.tsx` (Create)
*   **Type / Scope:** Kotinäkymä ja taktiikkanäkymä
*   **Proposed Changes:** `ThemeListView.tsx` listaa aktiiviset teemat ylimpänä ja arkistoidut teemat erillisenä avattavana ja suljettavana osiona; taktiikkakortit avaavat `#/tactic/<id>`-polun. `TacticPlayerView.tsx` kokoaa yläpalkin (sisältäen dev-ruudukkokytkimen), `PitchCanvas`-, `CalloutBand`- ja `PlaybackControls`-komponentit `100dvh`-asetteluun.

#### 17. `src/App.tsx`, `src/main.tsx` & `src/styles/app.css` (Create)
*   **Type / Scope:** Juurikomponentti, käynnistys ja pystynäytön tyylit
*   **Proposed Changes:** Kytkee hash-reitittimen, `<Show when={activeTactic()} keyed>` -kiinnityksen, SolidJS:n `ErrorBoundary`-virherajan (uudelleenlatauspainikkeella) ja `100dvh` + `env(safe-area-inset-*)` + kiinteän `6.5rem` ohjekaistan tyylit.

*   **Phase 4 Checkpoint:** `npm run typecheck && npm test && npm run build`

---

### Phase 5: Playwright E2E, CI/CD ja dokumentaatio

#### 18. `playwright.config.ts` & `tests/e2e/smoke.spec.ts` (Create)
*   **Type / Scope:** Mobiilin savutesti (Playwright Chromium)
*   **Proposed Changes:** `playwright.config.ts` käynnistää `npx vite preview --port 4173 --strictPort`, asettaa `webServer.url` ja `use.baseURL` osoitteeseen `http://localhost:4173/pelikirja/`, ja määrittelee kaksi pystynäyttöprojektia (`390×844` ja `375×667`, Chromium). `smoke.spec.ts` avaa kotinäkymän, navigoi referenssitaktiikkaan, askeltaa vaiheet läpi (`data-testid`-valitsimilla) ja varmistaa nolla konsoli-/sivuvirhettä, ei `NaN`-arvoja SVG:ssä, ei päällekkäisyyttä kentän ja ohjekaistan välillä sekä kentän minimikorkeuden säilymisen.

#### 19. `.github/workflows/deploy.yml` (Create)
*   **Type / Scope:** CI/CD-työnkulku (GitHub Actions)
*   **Proposed Changes:** Liipaistuu PR:ssä ja `main`-pushissa (Node 20). `build-and-test`-jobi ajaa `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, tarkistaa että `dist/` < `2097152` tavua, asentaa Chromiumin (`npx playwright install --with-deps chromium`), ajaa `npm run test:e2e`, ja `main`-haaran pushissa ajaa lopuksi `actions/configure-pages` sekä `actions/upload-pages-artifact` (lataa `dist/`-kansion). Erillinen `deploy`-jobi (`needs: build-and-test`, `if: github.ref == 'refs/heads/main' && github.event_name == 'push'`, `environment: github-pages`, oikeudet `contents: read`, `pages: write`, `id-token: write`, `concurrency`-lukitus) ajaa `actions/deploy-pages`.

#### 20. `README.md` (Create)
*   **Type / Scope:** Projektin dokumentaatio
*   **Proposed Changes:** Kuvaa paikallisen käynnistyksen, ohjeen uuden taktiikan luomiseen tekoälyllä (skeeman tiivistelmä, `tactics/index.ts`- ja `themes.ts`-rekisteröinti, dev-koordinaattiapu), julkisen repositorion tietosuojasäännön (numerot `1`–`11` + `git filter-repo` -ohje) sekä kertaluonteisen GitHub Pages -asetuksen (Source: GitHub Actions).

*   **Phase 5 Checkpoint:** `npm run typecheck && npm test && npm run build && npm run test:e2e`

### Verification Plan

*   **Compilation/Build & Size Gate:** `npm run typecheck && npm run build` ja `dist/`-kansion koko `< 2097152` tavua.
*   **Schema Validation & Unit Tests:** `npm test` (Vitest; kaikki taktiikat ja teemaviittaukset läpäisevät Zod-skeeman ja `stateAt` non-`NaN`-tarkistuksen; puhtaiden `geometry.ts`- ja `stateAt.ts`-moduulien haarakattavuus ≥ 85 %).
*   **E2E/Smoke Tests:** `npm run test:e2e` (Playwright Chromium pystykokoluokissa `390×844` ja `375×667`; nolla konsolivirhettä, ei `NaN`-arvoja SVG:ssä, ei kentän ja ohjekaistan päällekkäisyyttä).
*   **Manual Mobile Verification:** Tarkistetaan GitHub Pages -julkaisu oikealla iOS Safari- ja Android Chrome -puhelimella kotinäytölle lisättynä (tekstit ja painikkeet eivät leikkaudu tai mene päällekkäin, turva-alueet ja askellus toimivat).

--------------------------------------------------------------------------------

<!-- Provenance: Indicates initial structural drafting via EGM. -->

*Drafted with EGM*
