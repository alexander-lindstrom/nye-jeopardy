// All clues and responses. Edit freely, the rest of the game follows along.
// f = the clue shown on the board, s = the response, dd = true makes the tile a Daily Double.
// Five clues per category, in the order 100, 200, 300, 400, 500.
var QUIZ = {
  titel: "New Year’s Jeopardy",

  // Suggested team names (can be changed on the start screen)
  lag: ["Team Bubbly", "Team Fireworks", "Team Midnight", "Team Resolution", "Team Miss Sophie", "Team Hangover"],

  kategorier: [
    {
      namn: "Dictators",
      fragor: [
        { f: "As the story goes, he hit eleven holes-in-one the first time he ever played golf.",
          s: "Who is Kim Jong Il? (North Korea)" },
        { f: "His own counterintelligence chief counted 638 CIA plots to kill him, including an exploding cigar.",
          s: "Who is Fidel Castro? (Cuba)" },
        { f: "He gave himself the title “Lord of All the Beasts of the Earth and Fishes of the Seas”.",
          s: "Who is Idi Amin? (Uganda)" },
        { f: "As the story goes, he had all black dogs shot after hearing that a rival had turned into one.",
          s: "Who is François “Papa Doc” Duvalier? (Haiti)" },
        { f: "He covered a country roughly the size of Belgium with more than 170,000 concrete bunkers.",
          s: "Who is Enver Hoxha? (Albania)" }
      ]
    },
    {
      namn: "The 2000s",
      fragor: [
        { f: "If your crush didn’t reply on this chat program, you could send a nudge and shake their whole window.",
          s: "What is MSN Messenger?" },
        { f: "This Swedish-made ringtone star, in a helmet and no trousers, beat Coldplay to number one in the UK in 2005.",
          s: "Who is Crazy Frog?" },
        { f: "Before Facebook, Swedish teenagers signed each other’s guestbooks on this site.",
          s: "What is Lunarstorm?" },
        { f: "Fifty Swedish police officers raided this site’s servers on 31 May 2006. It was back online three days later.",
          s: "What is The Pirate Bay?" },
        { f: "He won the first season of Swedish Idol in 2004. And no, it wasn’t Darin.",
          s: "Who is Daniel Lindström?" }
      ]
    },
    {
      namn: "2026",
      fragor: [
        { f: "The age Sweden’s king turned on 30 April.",
          s: "What is 80?" },
        { f: "Collins Dictionary’s word of the year. It means completely outshining someone.",
          s: "What is mogging? (“mogga” in Swedish)" },
        { f: "Moments after winning Olympic bronze, Norwegian biathlete Sturla Holm Lægreid confessed to this on live TV.",
          s: "What is cheating on his girlfriend?" },
        { f: "In April, the crew of Artemis II travelled farther from Earth than anyone before them, beating the record set by this 1970 mission.",
          s: "What is Apollo 13?" },
        { f: "The number of days between Sweden’s election and parliament electing a prime minister. Within 5 counts.",
          s: "What is 78? (13 September to 30 November)" }
      ]
    },
    {
      namn: "Swedish Film Titles",
      fragor: [
        { f: "“Måndag hela veckan” (“Monday All Week”)",
          s: "What is Groundhog Day?" },
        { f: "“Titta vi flyger” (“Look, We’re Flying”)",
          s: "What is Airplane!?" },
        { f: "“Det våras för rymden” (“Springtime for Space”)",
          s: "What is Spaceballs?", dd: true },
        { f: "“Ett päron till farsa!” (“A Pear for a Dad!”)",
          s: "What is National Lampoon’s Vacation?" },
        { f: "“Polis ger servitris två miljoner i dricks” (“Cop Tips Waitress Two Million”), starring Nicolas Cage",
          s: "What is It Could Happen to You?" }
      ]
    },
    {
      namn: "IKEA or Place?",
      fragor: [
        { f: "Two are Swedish towns and one is an IKEA product. Name the IKEA product: Trosa, Skubb or Hjo.",
          s: "What is Skubb? (storage boxes)" },
        { f: "Two are IKEA products and one is a Swedish town. Name the town: Glis, Grums or Knagglig.",
          s: "What is Grums? (in Värmland)" },
        { f: "Two are Swedish villages and one is an IKEA product. Name the IKEA product: Sexdrega, Fniss or Kräklingbo.",
          s: "What is Fniss? (a wastebasket)" },
        { f: "This one is both: an IKEA shelf and a real village next to Luleå’s airport.",
          s: "What is Kallax?" },
        { f: "Bolmen is also both. Name the IKEA product and the type of place.",
          s: "What are a toilet brush and a lake? (in Småland)" }
      ]
    }
  ],

  final: {
    kategori: "New Year’s Eve on Swedish TV",
    f: "Miss Sophie’s four guests who never show up in “Dinner for One” (“Grevinnan och betjänten”). Name at least two.",
    s: "Who are Sir Toby, Admiral von Schneider, Mr Pomeroy and Mr Winterbottom?"
  }
};
