# Pelikirja

Julkinen, pystynäytölle suunniteltu mobiili pelikirjasovellus jalkapallojoukkueelle (Vite + SolidJS + TypeScript + inline-SVG). Julkaistaan staattisena sivustona GitHub Pagesiin polkuun `/pelikirja/`.

## Paikallinen kehitys

```zsh
# macOS: nosta avointen tiedostojen raja tarvittaessa
ulimit -n 10240

npm ci
npm run dev
```

Avaa selaimessa `http://localhost:5173/pelikirja/`. Kehitystilassa yläpalkissa on **Grid**-painike, jolla voi näyttää metrikoordinaattiruudukon (`68 m × 105 m`) ja kopioida klikatut koordinaatit leikepöydälle.

## Tarkistuskomennot

```zsh
npm run typecheck   # TypeScript-tyyppitarkistus
npm test            # Vitest + Zod-skeematarkistus + kattavuus (>= 85 %)
npm run build       # Tuotantokäännös kansioon dist/
npm run test:e2e    # Playwright-savutesti mobiilipystynäytöillä (390x844, 375x667)
```

## Uuden taktiikan lisääminen (tekoälyavusteisesti)

1. Luo uusi tiedosto kansioon `src/data/tactics/<id>.ts` hyödyntäen `createFormation`-apufunktiota (`src/data/formations.ts`) ja `Tactic`-tyyppiä (`src/schema/tactic.ts`).
   * Koordinaatit metreinä: `x ∈ [0, 68]`, `y ∈ [0, 105]`, oma joukkue hyökkää ylöspäin (`y = 0`).
   * Kenttätilat: `"full"`, `"half"` (`halfSide: "attack" | "defend"`) tai `"plain"` (valinnainen `cameraBox`).
   * Pelaajatunnisteet (`id`): `home-1`..`home-11`, `away-1`..`away-11`.
   * Vaihekohtaiset merkinnät: `marking` (vartiointiviiva), `gap` (välin sulkeminen), `runArrow` (katkoviiva + nuoli).
2. Rekisteröi taktiikka tiedostoon `src/data/tactics/index.ts`.
3. Lisää taktiikan `id` aktiiviseen teemaan tiedostossa `src/data/themes.ts`.
4. Aja `npm run typecheck && npm test` ja tarkista animaatio paikallisesti (`npm run dev`) ennen pushia.

## Tietosuoja julkisessa repositoriossa

Tämä repositorio on julkinen. **Älä koskaan tallenna koodiin, taktiikoihin tai commit-viesteihin alaikäisten pelaajien oikeita nimiä, henkilökohtaisten pelinumeroiden yhdistämistä nimiin tai tarkkoja otteluaikatauluja.**

* Zod-skeema pakottaa `PlayerEntity.label`-kentän pelipaikkanumeroihin `"1"`–`"11"` (`/^(?:[1-9]|1[01])$/`).
* Jos henkilötieto päätyy vahingossa git-historiaan, pelkkä `git revert` ei poista sitä historiasta — puhdista historia `git filter-repo` -työkalulla ja pakotetulla pushilla.

## GitHub Pages -julkaisu

1. Ota repositorion asetuksissa kerran käyttöön: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push `main`-haaraan ajaa `.github/workflows/deploy.yml` -putken (tyyppitarkistus, yksikkö- ja skeematestit, `< 2 Mt` kokotarkistus, Playwright E2E) ja julkaisee sivuston osoitteeseen `https://<käyttäjä>.github.io/pelikirja/`.
