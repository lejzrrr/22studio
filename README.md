# 22Studio

Jednostránkový web nahrávacího studia v Karlových Varech. Obsahuje nabídku služeb, tři reference se Spotify přehrávači a kontakt přes Instagram. Web běží jako statické HTML, CSS a JavaScript.

## GitHub Pages

1. Vlož obsah rozbaleného archivu do kořene repozitáře. Soubor `index.html`, složka `assets` a soubor `.nojekyll` mají být přímo v kořeni.
2. V repozitáři otevři **Settings → Pages** a u **Source** vyber **Deploy from a branch**.
3. Vyber větev `main`, složku `/ (root)` a klikni na **Save**.
4. Adresa nasazeného webu se objeví v nastavení **Pages**.

[Dokumentace GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Lokální náhled

V kořeni projektu spusť:

```sh
python3 -m http.server 2222 --bind 127.0.0.1
```

Otevři [http://127.0.0.1:2222/](http://127.0.0.1:2222/). Přehrávače v referencích vyžadují připojení ke Spotify.

## Úpravy

- `index.html` obsahuje texty, odkazy a přehrávače.
- `styles.css` obsahuje sazbu, barvy a mobilní rozvržení.
- `motion.js` řídí nástupy a pohyb při scrollování.
- `assets/` obsahuje SVG loga, obrázky, písma Space Mono a Space Grotesk a jejich licence.
