# Livräddaren – första hjälpen, HLR och vattensäkerhet

Livräddaren – första hjälpen, HLR och vattensäkerhet is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://livraddaren.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/livraddaren

> Lägg hjälpens ordning rätt vid en olycka: säkerhet först, sedan larm, sedan åtgärd. Femton kedjor i tre nivåer – vid olyckan, vid hjärtstopp och vid vattnet – med tryck mot blödning, kylning av brännskada, HLR 30:2, hjärtstartare och säkert agerande på is.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Lägg hjälpens ordning rätt vid en olycka: säkerhet först, sedan larm, sedan åtgärd. Femton kedjor i tre nivåer – vid olyckan, vid hjärtstopp och vid vattnet – med tryck mot blödning, kylning av brännskada, HLR 30:2, hjärtstartare och säkert agerande på is.

![Livräddaren – första hjälpen, HLR och vattensäkerhet](public/kort.png)

**Spela:** https://livraddaren.skolappar.org · **På Skolappar:** [skolappar.org/app/livraddaren](https://www.skolappar.org/app/livraddaren) · öppen källkod (MIT)

## Om appen

Idrott och hälsa åk 7–9: första hjälpen, HLR och säkerhet vid vatten. Ett tomt kedjespår och fyra till fem blandade stegkort – eleven trycker på nästa steg och rätt kort flyttar in i kedjan. Nivå 1 Vid olyckan: skydda platsen, larma 112, tryck mot blödning, kyl brännskadan i 20 minuter, skölj ögat, lägg i stabilt sidoläge, ring Giftinformationscentralen. Nivå 2 Hjärtstopp och HLR: 30 tryck och 2 inblåsningar, 100–120 tryck i minuten, 5–6 cm djupt, hjärtstartarens fyra steg, barn-HLR 15:2. Nivå 3 Vid vattnet: ropa–kasta–ro istället för att hoppa i, livboj, isvaka, flytväst, kontroll efter drunkning. Fel kostar ingenting: en ledtråd efter första felet, rätt kort pulserar efter två, och varje kedja avslutas med en skriven och uppläst förklaring. Stjärna bara när eleven lagt rätt direkt. Ingen klocka, inget som tar slut, ingen inloggning. Fakta från HLR-rådet, 1177 Vårdguiden, Svenska Livräddningssällskapet och Giftinformationscentralen, angivna i appen.

## Läroplanen

Livräddaren följer Lgr22 och tränar det här centrala innehållet:

- **Idrott och hälsa, åk 7–9 – Friluftsliv och utevistelse:** Badvett och säkerhet vid vatten under olika årstider. Hantering av nödsituationer i och vid vatten med hjälpredskap. (IDH.7-9.2.5)
- **Idrott och hälsa, åk 7–9 – Hälsa och levnadsvanor:** Första hjälpen och hjärt- och lungräddning. (IDH.7-9.3.8)

## Om Skolappar

Livräddaren är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Livräddaren körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
