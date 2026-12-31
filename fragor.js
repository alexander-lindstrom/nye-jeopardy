// Alla frågor och svar. Ändra fritt här, resten av spelet hänger med.
// f = ledtråden, s = svaret (båda på engelska), dd = true gör rutan till Daily Double.
// Fem frågor per kategori, i ordning 100, 200, 300, 400, 500.
var QUIZ = {
  titel: "Nyårsjeopardy",

  // Förslag på lagnamn (går att ändra på startskärmen)
  lag: ["Lag Bubbel", "Lag Raketost", "Lag Tolvslaget", "Lag Nyårslöfte", "Lag Grevinnan", "Lag Betjänten"],

  kategorier: [
    {
      namn: "Diktatorer",
      fragor: [
        {
          f: "As the story goes, he hit eleven holes-in-one the first time he ever played golf.",
          s: "Who is Kim Jong Il? (North Korea)"
        },
        {
          f: "His own counterintelligence chief counted 638 CIA plots to kill him, including an exploding cigar.",
          s: "Who is Fidel Castro? (Cuba)"
        },
        {
          f: "He gave himself an extremely long title. Unofficially, he called himself “the Last King of Scotland”.",
          s: "Who is Idi Amin? (Uganda)"
        },
        {
          f: "As the story goes, he had all black dogs shot after hearing that a rival had turned into one.",
          s: "Who is François “Papa Doc” Duvalier? (Haiti)"
        },
        {
          f: "He covered a country roughly the size of Belgium with more than 170,000 concrete bunkers.",
          s: "Who is Enver Hoxha? (Albania)"
        }
      ]
    },
    {
      namn: "00-talet",
      fragor: [
        {
          f: "If your friend didn’t reply on this chat program, you could send a nudge and shake their whole window.",
          s: "What is MSN Messenger?"
        },
        {
          f: "The nonsense chorus of this 2002 summer hit, which came with its own dance, is a garbled “Rapper’s Delight”.",
          s: "What is The Ketchup Song? (“Aserejé” by Las Ketchup)"
        },
        {
          f: "Before Facebook, Swedish teenagers signed each other’s guestbooks on this site.",
          s: "What is Lunarstorm?"
        },
        {
          f: "Fifty Swedish police officers raided this site’s servers on 31 May 2006. It was back online three days later.",
          s: "What is The Pirate Bay?"
        },
        {
          f: "The first video ever uploaded to YouTube, in 2005, shows one of the founders standing in front of these animals.",
          s: "What are elephants? (“Me at the zoo”)"
        }
      ]
    },
    {
      namn: "2026",
      fragor: [
        {
          f: "Punch, a baby monkey rejected by his mother at a Japanese zoo, went viral clinging to a stuffed orangutan from this company.",
          s: "What is IKEA?"
        },
        {
          f: "On April Fools’ Day, Sweden really did halve the VAT on this.",
          s: "What is food? (from 12 to 6 percent)"
        },
        {
          f: "Moments after winning Olympic bronze, Norwegian biathlete Sturla Holm Lægreid confessed to this on live TV.",
          s: "What is cheating on his girlfriend?"
        },
        {
          f: "On the way around the Moon, a jar of this floated past the camera during Artemis II’s live broadcast.",
          s: "What is Nutella?"
        },
        {
          f: "The number of days between Sweden’s election and parliament electing a prime minister. Within 5 days.",
          s: "What is 78? (13 September to 30 November)"
        }
      ]
    },
    {
      namn: "Svenska filmtitlar",
      fragor: [
        {
          f: "“Måndag hela veckan” (“Monday All Week”)",
          s: "What is Groundhog Day?"
        },
        {
          f: "“Snuten i Hollywood” (“The Cop in Hollywood”)",
          s: "What is Beverly Hills Cop?"
        },
        {
          f: "“Det våras för rymden” (“Springtime for Space”)",
          s: "What is Spaceballs?", dd: true
        },
        {
          f: "“Släkten är värst” (“Relatives Are the Worst”), a comedy from 2000",
          s: "What is Meet the Parents?"
        },
        {
          f: "“Dumpad” (“Dumped”), a comedy from 2008",
          s: "What is Forgetting Sarah Marshall?"
        }
      ]
    },
    {
      namn: "Nya ord",
      fragor: [
        {
          f: "“Sträcktitta” (“stretch-watch”) is the Swedish word for doing this with a TV series.",
          s: "What is binge-watching?"
        },
        {
          f: "Collins Dictionary’s word of the year for 2026. It means completely outshining someone.",
          s: "What is mogging? (“mogga” in Swedish)"
        },
        {
          f: "“Himlaglim” (“sky gleam”) sounds romantic, but it’s really a form of this, seen above big cities.",
          s: "What is light pollution?"
        },
        {
          f: "“Spökvatten” (“ghost water”) is drinking water turned cloudy by a splash of this.",
          s: "What is milk?"
        },
        {
          f: "An “umarell”, a word borrowed from Italian, is a man who likes to stand around watching this.",
          s: "What is construction work? (or any other public works)"
        }
      ]
    }
  ],

  final: {
    kategori: "Nyårsafton på tv",
    f: "Miss Sophie’s four guests who never show up in “Dinner for One” (“Grevinnan och betjänten”). Name at least two.",
    s: "Who are Sir Toby, Admiral von Schneider, Mr Pomeroy and Mr Winterbottom?"
  }
};
