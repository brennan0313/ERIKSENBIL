# ERIKSEN BIL NETTSIDE

Nettside for bruktbilforhandleren Eriksen Bil.

## Lokal forhåndsvisning

1. Åpne et terminalvindu i prosjektmappen.
   - I GitHub Codespaces: `cd /workspaces/ERIKSENBIL`
   - Lokalt: `cd` inn i mappen der du har klonet repoet.
2. Sjekk at du ser filene:
   ```bash
   ls
   ```
   Du skal se `index.html`, `styles.css`, `script.js` og mappen `assets/`.
3. Start en enkel HTTP-server:
   ```bash
   python3 -m http.server 8000
   ```
   Hvis miljøet ditt bare har kommandoen `python`, kan du bruke `python -m http.server 8000`.
4. I GitHub Codespaces dukker port 8000 opp under **Ports**. Klikk på URL-en som lages (f.eks. `https://<navn>-8000.app.github.dev/`) for å åpne forhåndsvisningen. Lokalt åpner du `http://localhost:8000/` i nettleseren.
5. Trykk `Ctrl+C` i terminalen for å stoppe serveren når du er ferdig.

## Feilsøking
- Får du beskjed om at `python` ikke finnes? Prøv `python3` eller `py` i stedet.
- Hvis ingenting skjer i GitHub-terminalen, kan det hende du ikke har åpnet porten ennå. Hold terminalen åpen, og åpne lenken i **Ports**-panelet.

## Publisering
Siden består av statiske filer og kan hostes på GitHub Pages, Netlify, Vercel eller en hvilken som helst webserver som støtter statisk innhold.
