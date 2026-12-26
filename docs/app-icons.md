# Ikony aplikace

## Zdroj

`src/public/favicon.svg` je logo a jediný zdroj. Vzniká z něj favicon, logo v aplikaci i všechny ikony
pro PWA a Apple; při sestavení je vykreslují `src/vite.config.ts` a `src/pwa-assets.config.ts`.

## Vzhled

- Dlaždice 512 × 512 s úhlopříčným přechodem z `#f7833a` (vlevo nahoře) do `#c23a0a` (vpravo dole).
- Maskovatelná ikona 512 px a `background_color` v manifestu mají barvu `#dc5e22`.
- Bílá kresba s oblými konci a spoji: otazník s rohy, jeho tečka je zelená `#4cc98e`.
- Poloměr rohů je 113 (22 %) v logu a ve faviconu. Ikona pro Apple a maskovatelné ikony sahají až
  k okraji; zaobluje je platforma.
- Kresba zabírá asi 72 % dlaždice v logu, ve faviconu, v ikoně pro Apple a v ikonách s účelem `any`,
  v maskovatelných ikonách asi 60 %.

## Rozhodnutí

- **Menší kresba v maskovatelných ikonách.** Launcher Androidu ořízne maskovatelnou ikonu do vlastního
  tvaru a zachová jen kruh o průměru 80 %; větší kresba by se ořízla.
- **Jednobarevná maskovatelná ikona 512 px.** Android kreslí úvodní obrazovku PWA z maskovatelné ikony
  bez masky, na `background_color`. Chrome vybírá ikonu pro úvodní obrazovku podle ideální velikosti
  128 dp a pro launcher podle 83 dp a vezme nejmenší ikonu, která je aspoň tak velká. Maskovatelné
  ikony do 333 px si proto nechávají přechod pro launcher a ta s 512 px je jednobarevná v barvě
  `background_color`, takže úvodní obrazovka ukáže kresbu bez čtverce. Při hustotě pixelů pod asi 2,6×
  dostane úvodní obrazovka ikonu s přechodem a okraj čtverce je slabě vidět.
