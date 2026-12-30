// Alla frågor och svar. Ändra fritt här, resten av spelet hänger med.
// f = fråga, s = svar, dd = true gör rutan till Daily Double.
// Fem frågor per kategori, i ordning 100, 200, 300, 400, 500.
var QUIZ = {
  titel: "Nyårsjeopardy",

  // Förslag på lagnamn (går att ändra på startskärmen)
  lag: ["Lag Bubbel", "Lag Raketost", "Lag Tolvslaget", "Lag Nyårslöfte", "Lag Grevinnan", "Lag Betjänten"],

  kategorier: [
    {
      namn: "Diktatorer",
      fragor: [
        { f: "Han sökte in på konstakademin i Wien två gånger och fick nej båda gångerna. Vem?",
          s: "Adolf Hitler" },
        { f: "Enligt hans egen kontraspionagechef försökte CIA mörda honom 638 gånger, bland annat med en exploderande cigarr. Vem?",
          s: "Fidel Castro" },
        { f: "Vilken diktator gav sig själv titeln ”Herre över alla jordens djur och havens fiskar”?",
          s: "Idi Amin (Uganda)" },
        { f: "1974 vann ABBA Eurovision. Portugals bidrag kom delat sist, men några veckor senare spelades låten på radio som hemlig signal. För vad?",
          s: "Militärkuppen som störtade diktaturen (Nejlikerevolutionen)" },
        { f: "Vilken diktator fyllde ett land ungefär lika stort som Småland med över 170 000 betongbunkrar?",
          s: "Enver Hoxha (Albanien)" }
      ]
    },
    {
      namn: "00-talet",
      fragor: [
        { f: "På vilken svensk sajt hängde halva högstadiet i varandras gästböcker i början av 00-talet?",
          s: "Lunarstorm" },
        { f: "Fyll i Basshunters låttitel från 2006: ”Vi sitter i Ventrilo och …”",
          s: "”… spelar DotA”" },
        { f: "Den 31 maj 2006 beslagtog 50 svenska poliser servrar i en razzia. Vilken sajt var de ute efter? Den var igång igen efter tre dagar.",
          s: "The Pirate Bay" },
        { f: "Vem vann första säsongen av svenska Idol, 2004? (Nej, inte Darin.)",
          s: "Daniel Lindström" },
        { f: "2003 folkomröstade Sverige om euron. Hur många procent röstade nej? Rätt inom 2 procentenheter.",
          s: "55,9 procent" }
      ]
    },
    {
      namn: "2026",
      fragor: [
        { f: "Hur gammal fyllde kungen den 30 april?",
          s: "80 år" },
        { f: "Vilka två lag möttes i VM-finalen i fotboll i somras, och vilka vann?",
          s: "Spanien slog Argentina med 1–0" },
        { f: "Sverige kom på 20:e plats i Eurovision i Wien. Vilket land vann?",
          s: "Bulgarien (Dara med ”Bangaranga”)" },
        { f: "”Mogga” är med på Språkrådets nyordslista 2026. Vad betyder det?",
          s: "Att överglänsa eller utklassa någon" },
        { f: "Hur många dagar tog det från valdagen till att riksdagen valde en statsminister? Rätt inom 5 dagar.",
          s: "78 dagar (13 september till 30 november)" }
      ]
    },
    {
      namn: "Svenska filmtitlar",
      fragor: [
        { f: "”Hajen”. Vad heter filmen i original?",
          s: "Jaws" },
        { f: "”Nyckeln till frihet”. Vad heter filmen i original?",
          s: "The Shawshank Redemption" },
        { f: "”Måndag hela veckan”. Vad heter filmen i original?",
          s: "Groundhog Day", dd: true },
        { f: "”Titta vi flyger”. Vad heter filmen i original?",
          s: "Airplane!" },
        { f: "”Lida”. Vad heter filmen i original?",
          s: "Misery" }
      ]
    },
    {
      namn: "IKEA eller ort?",
      fragor: [
        { f: "Alla tre är IKEA-soffor, men vilken är också en kommun i Skåne: Ektorp, Klippan eller Söderhamn?",
          s: "Klippan" },
        { f: "Två är svenska orter och en är en papperskorg från IKEA. Vilken är papperskorgen: Sexdrega, Fniss eller Kräklingbo?",
          s: "Fniss" },
        { f: "Bolmen är en toalettborste på IKEA. Vad är Bolmen på riktigt?",
          s: "En sjö i Småland" },
        { f: "Hyllan Kallax delar namn med en riktig ort som ligger vid en flygplats. Utanför vilken stad?",
          s: "Luleå" },
        { f: "Vad står alla fyra bokstäverna i IKEA för?",
          s: "Ingvar Kamprad Elmtaryd Agunnaryd (gården och byn)" }
      ]
    }
  ],

  final: {
    kategori: "Nyårsafton på tv",
    f: "I ”Grevinnan och betjänten” har Miss Sophie bjudit fyra gäster som aldrig dyker upp. Skriv ner minst två av dem.",
    s: "Sir Toby, amiral von Schneider, Mr Pomeroy och Mr Winterbottom"
  }
};
