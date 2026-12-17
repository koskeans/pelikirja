# AGENTS.md — Pelikirja

Ohjeet tekoälyagenteille ja kehittäjille `pelikirja`-repositorion jatkokehitykseen.

## Projektin yleiskuva

* **Tarkoitus:** Julkinen, pystynäytölle optimoitu mobiili pelikirja 15-vuotiaille jalkapalloilijoille. Julkaistaan staattisena sivustona GitHub Pagesiin polkuun `/pelikirja/`.
* **Pino:** Vite + SolidJS + TypeScript + inline-SVG. Ei taustapalvelinta, ei kirjautumista, ei analytiikkaa, ei Service Workeria (v1).
* **Arkkitehtuuridokumentti:** Katso tarkat perustelut ja sopimukset tiedostosta `docs/designs/pelikirja.md`.

## Kriittiset säännöt agenteille

1. **Pienet ja tiheät commitit (rollback-turva):**
   * Tee aina pieni, looginen commit jokaisen valmistuneen muutoksen, uuden taktiikan tai vaiheen jälkeen.
   * Pidä työtila puhtaana ja älä niputa toisiinsa liittymättömiä muutoksia samaan commitiin, jotta yksittäinen muutos on helppo perua (`git revert`).
   * Aja tarkistukset ennen jokaista committia (`npm run typecheck && npm test`).

2. **Alaikäisten tietosuoja julkisessa repositoriossa (ehdoton):**
   * Repositorio ja GitHub Pages -sivusto ovat julkisia.
   * **Älä koskaan** kirjoita pelaajien oikeita nimiä, henkilökohtaisten pelinumeroiden yhdistämistä nimiin tai tarkkoja ottelu-/harjoitusaikatauluja koodiin, taktiikkadataan tai commit-viesteihin.
   * `PlayerEntity.label` saa sisältää vain perinteiset pelipaikkanumerot `"1"`–`"11"` (`/^(?:[1-9]|1[01])$/`).

3. **Ei salaisuuksia repositorioon (ehdoton):**
   * **Älä koskaan** commitoi mitään salaisuuksia (API-avaimia, tokeneita, salasanoja, yksityisiä avaimia, `.env`-tiedostoja tms.) missään vaiheessa — älä koodiin, konfiguraatioihin, testeihin tai commit-viesteihin.
   * Tarkista muutetut tiedostot ennen jokaista committia, ettei niihin ole jäänyt salaisuuksia.

4. **Ei `zod`-kirjastoa selainpakettiin:**
   * `zod` on `devDependencies`-riippuvuus. Käytä `src/schema/tactic.ts`-tiedostosta selainkoodissa **vain `import type` -tuonteja**.
   * Pidä tuotantopaketti (`dist/`) pienenä (kovaraja `< 2 Mt`, ei video- tai raskaita bittikarttatiedostoja).

5. **Yhtenäinen metrikoordinaatisto (`68 m × 105 m`):**
   * `x ∈ [0, 68]` (vasemmalta oikealle), `y ∈ [0, 105]` (ylhäältä alas). Oma joukkue hyökkää aina ylöspäin kohti `y = 0`.
   * Kenttätilat (`full`, `half` + `halfSide: "attack" | "defend"`, `plain` + valinnainen `cameraBox`) ovat pelkkiä kamerarajauksia (`getPitchViewBox`).
   * `stateAt.ts` ja `geometry.ts` ovat puhtaita funktioita ilman DOM-riippuvuuksia (pidä haarakattavuus ≥ 85 %).

6. **SolidJS-reaktiivisuus ja GitHub Pages -alipolku:**
   * Älä pura komponenttien propseja (`const { foo } = props` rikkoo reaktiivisuuden).
   * `PitchCanvas.tsx` iteroi staattisen `props.tactic.players`-listan ja lukee sijainnit reaktiivisesti `props.frame().players[player.id]`-kautta.
   * `vite.config.ts` käyttää `base: "/pelikirja/"` ja `router.ts` käyttää hash-reititystä (`#/`, `#/tactic/<id>`).

## Uuden taktiikan lisääminen

1. Luo `src/data/tactics/<id>.ts` käyttäen `createFormation`-apufunktiota (`src/data/formations.ts`) ja `import type { Tactic } from "../../schema/tactic"`.
   * Käytä pelaajatunnisteita `home-1`..`home-11` ja `away-1`..`away-11`.
   * Pidä vaiheen `title` ≤ 50 merkkiä ja `instruction` ≤ 160 merkkiä (kiinteäkorkuinen `CalloutBand`).
   * Varmista, että fokuspelaajat, pallo ja merkinnät (`marking`, `gap`, `runArrow`) pysyvät aktiivisen `viewBox`-rajauksen sisällä.
2. Rekisteröi taktiikka tiedostoon `src/data/tactics/index.ts`.
3. Lisää taktiikan `id` aktiiviseen teemaan tiedostossa `src/data/themes.ts`.
4. Aja tarkistukset ja tee oma commit taktiikalle:

```zsh
# macOS: nosta avointen tiedostojen raja tarvittaessa
ulimit -n 10240

npm run typecheck
npm test
npm run build
npm run test:e2e
```

## Julkaisu ja palautus

* Push `main`-haaraan ajaa `.github/workflows/deploy.yml`-työnkulun ja julkaisee `dist/`-kansion GitHub Pagesiin.
* Virheellinen muutos perutaan komennolla `git revert <commit>` ja puskemalla `main`-haaraan (HTTP-välimuisti päivittyy ~10 minuutissa).
* Jos julkiseen historiaan päätyy vahingossa henkilötietoja tai salaisuuksia, mitätöi vuotaneet salaisuudet välittömästi ja puhdista historia `git filter-repo`-työkalulla.
