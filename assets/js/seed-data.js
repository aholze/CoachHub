// Holbæk Red Devils Trænerhub — Standard træningsdata (2026–2029)
window.HRD_DEFAULT_COACHES = [
  { id: "Alexander", name: "Alexander", role: "Head Coach / OC / DC", is_admin: true },
  { id: "Tobias", name: "Tobias", role: "Assistant Head Coach / OL", is_admin: false },
  { id: "Alesandro", name: "Alesandro", role: "QB / WR Coach", is_admin: false },
  { id: "Casper", name: "Casper", role: "WR / DB Coach", is_admin: false },
  { id: "Peter", name: "Peter", role: "WR / DB Coach", is_admin: false },
  { id: "Lucas", name: "Lucas", role: "Assistant Coach", is_admin: false }
];

window.HRD_DEFAULT_DOCS = [
  {
    id: "traenerorganisation",
    title: "Trænerorganisation, ansvarsområder og samarbejde",
    category: "Organisation",
    summary: "Rollefordeling for Head Coach, OC, DC, Assistant HC og positionstrænere i Holbæk Red Devils.",
    url: "",
    updated: "Dec 2026",
    sections: [
      {
        heading: "Formål og struktur",
        body: "Klar ansvarsfordeling sikrer, at træningen på Arenavej 1 kører flydende, og at ingen står alene med planlægning, opstart eller opfølgning."
      },
      {
        heading: "Roller i trænerstaben",
        bullets: [
          "Head Coach / OC / DC: Overordnet retning, kampplan, angrebs- og forsvarskoordination samt koordinering med klub og trænere.",
          "Assistant Head Coach: Støtter den daglige drift, træningsafvikling og indgår som fast backup og sparringspartner.",
          "Positionstrænere (OL, QB/WR, WR/DB, assistenter): Ansvarlige for teknisk træning, feedback i indy/group og sikkerhed i egne grupper."
        ]
      },
      {
        heading: "Samarbejde og fremmøde",
        bullets: [
          "Opdatér altid fremmøde i Trænerkalenderen i god tid, så bemandingsstatus (GRØN / GUL / RØD) passer.",
          "Aftal tydeligt, hvem der tager ansvarlig træner-rollen, hvis nøglepersoner har afbud."
        ]
      }
    ]
  },
  {
    id: "klubidentitet-vaerdier",
    title: "Klubidentitet, Værdier & Adfærdskodeks",
    category: "Klub",
    summary: "More Than Football. One Family. One Team. One Community. Retningslinjer for kultur, fællesskab og træningsmiljø.",
    url: "",
    updated: "Dec 2026",
    sections: [
      {
        heading: "More Than Football",
        body: "Vi bygger et miljø, hvor udvikling som menneske og holdkammerat vægter lige så højt som resultater på tavlen. Alle skal føle sig velkomne og trygge – uanset erfaring og niveau."
      },
      {
        heading: "One Family · One Team · One Community",
        bullets: [
          "One Family: Vi tager hånd om hinanden, taler ordentligt til hinanden og skaber en stærk kultur omkring klubben.",
          "One Team: Vi arbejder sammen på tværs af enheder og positioner – angreb, forsvar og trænere er én samlet enhed.",
          "One Community: Vi repræsenterer Holbæk Red Devils med stolthed både på Arenavej 1, til kampe og i det omkringliggende miljø."
        ]
      },
      {
        heading: "Trænernes rolle i kulturen",
        body: "Som trænere sætter vi standarden gennem ro, tydelighed, tålmodighed og god forberedelse ved hvert eneste træningspas."
      }
    ]
  },
  {
    id: "standard-traeningsstruktur",
    title: "Standard Træningsstruktur (Tirsdag & Torsdag)",
    category: "Træning",
    summary: "Tidsplan og opbygning for 2-timers træningspas på Arenavej 1: opvarmning, indy, group og team.",
    url: "",
    updated: "Dec 2026",
    sections: [
      {
        heading: "Rammer for træningspasset",
        body: "Standardtræning kører tirsdag og torsdag kl. 18:30 – 20:30 på Arenavej 1, Holbæk. Trænerne møder ind i god tid, så udstyr, baner og plan er klar til start."
      },
      {
        heading: "Typisk opbygning (2 timer)",
        bullets: [
          "Opstart & opvarmning: Klargøring, mobilitet, aktivering og fodarbejde, så alle er varme og fokuserede.",
          "Individual (Indy): Grundteknik, kropskontrol og positionsspecifikke øvelser i mindre grupper.",
          "Group: Samspil i mindre enheder (f.eks. O-line/RB/QB/WR eller DB/LB/DL) med fokus på reads og timing.",
          "Team: Helhedstræning, tempo, kommunikation og overførsel af koncept til spil."
        ]
      },
      {
        heading: "Afslutning",
        body: "Kort opsamling, oprydning af udstyr og fælles afrunding, så alle går fra banen med en klar takeaway."
      }
    ]
  },
  {
    id: "playbook-wristcoach",
    title: "9-mands Playbook & Wristcoach Oversigt",
    category: "Taktik",
    summary: "Offensive formationer (Trey m.fl.), passing concepts (Dagger, Smash, Seam/Fade) og defensive fronts.",
    url: "",
    updated: "Dec 2026",
    sections: [
      {
        heading: "9-mands system og sprog",
        body: "Playbook og wristcoach er bygget til hurtig, entydig kommunikation på banen i 9-mands football, så både trænere og spillere kan eksekvere uden tvivl om assignment."
      },
      {
        heading: "Angreb: Formationer og kastekoncepter",
        bullets: [
          "Formationer: Bl.a. Trey og tilhørende variationer med klar spacing og løbebalance.",
          "Passing concepts: Bl.a. Dagger, Smash og Seam/Fade med tydelige høj/lav- eller indvendig/udvendig-reads.",
          "Løbespil: Samspil mellem linjeblokke, pull/angles og backfield-timing."
        ]
      },
      {
        heading: "Forsvar & wristcoach-brug",
        bullets: [
          "Defensive fronts: Tydelige opstillinger, gap-ansvar og dækningsprincipper mod både løb og kast.",
          "Wristcoach: Bruges til hurtigt kald og overblik på sidelinjen – hold numre og kald opdateret, når nye spil tilføjes."
        ]
      }
    ]
  }
];


window.HRD_SEED_TRAININGS = [
  {
    "id": "2026-12-01",
    "date": "2026-12-01",
    "year": 2026,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Alexander",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Afbud",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Afbud"
    }
  },
  {
    "id": "2026-12-03",
    "date": "2026-12-03",
    "year": 2026,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Alexander",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Afbud"
    }
  },
  {
    "id": "2026-12-08",
    "date": "2026-12-08",
    "year": 2026,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Alexander",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Afbud",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Afbud"
    }
  },
  {
    "id": "2026-12-10",
    "date": "2026-12-10",
    "year": 2026,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Alexander",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Måske",
      "Casper": "Kommer",
      "Peter": "Afbud",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2026-12-15",
    "date": "2026-12-15",
    "year": 2026,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Alexander",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Afbud",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Afbud"
    }
  },
  {
    "id": "2026-12-17",
    "date": "2026-12-17",
    "year": 2026,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Alexander",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Afbud"
    }
  },
  {
    "id": "2026-12-22",
    "date": "2026-12-22",
    "year": 2026,
    "month": 12,
    "title": "Juleferie",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": true,
    "responsible": "Alexander",
    "note": "Juleferie – ingen træning",
    "attendance": {
      "Alexander": "FERIE",
      "Tobias": "FERIE",
      "Alesandro": "FERIE",
      "Casper": "FERIE",
      "Peter": "FERIE",
      "Lucas": "FERIE"
    }
  },
  {
    "id": "2026-12-24",
    "date": "2026-12-24",
    "year": 2026,
    "month": 12,
    "title": "Juleferie",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": true,
    "responsible": "Alexander",
    "note": "Juleferie – ingen træning",
    "attendance": {
      "Alexander": "FERIE",
      "Tobias": "FERIE",
      "Alesandro": "FERIE",
      "Casper": "FERIE",
      "Peter": "FERIE",
      "Lucas": "FERIE"
    }
  },
  {
    "id": "2026-12-28",
    "date": "2026-12-28",
    "year": 2026,
    "month": 12,
    "title": "Juleferie",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": true,
    "responsible": "Alexander",
    "note": "Juleferie – ingen træning",
    "attendance": {
      "Alexander": "FERIE",
      "Tobias": "FERIE",
      "Alesandro": "FERIE",
      "Casper": "FERIE",
      "Peter": "FERIE",
      "Lucas": "FERIE"
    }
  },
  {
    "id": "2026-12-31",
    "date": "2026-12-31",
    "year": 2026,
    "month": 12,
    "title": "Juleferie",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": true,
    "responsible": "Alexander",
    "note": "Juleferie – ingen træning",
    "attendance": {
      "Alexander": "FERIE",
      "Tobias": "FERIE",
      "Alesandro": "FERIE",
      "Casper": "FERIE",
      "Peter": "FERIE",
      "Lucas": "FERIE"
    }
  },
  {
    "id": "2027-01-05",
    "date": "2027-01-05",
    "year": 2027,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-01-07",
    "date": "2027-01-07",
    "year": 2027,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-01-12",
    "date": "2027-01-12",
    "year": 2027,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-01-14",
    "date": "2027-01-14",
    "year": 2027,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-01-19",
    "date": "2027-01-19",
    "year": 2027,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-01-21",
    "date": "2027-01-21",
    "year": 2027,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-01-26",
    "date": "2027-01-26",
    "year": 2027,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-01-28",
    "date": "2027-01-28",
    "year": 2027,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-02-02",
    "date": "2027-02-02",
    "year": 2027,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Afbud",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-02-04",
    "date": "2027-02-04",
    "year": 2027,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-02-09",
    "date": "2027-02-09",
    "year": 2027,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-02-11",
    "date": "2027-02-11",
    "year": 2027,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Afbud",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-02-16",
    "date": "2027-02-16",
    "year": 2027,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-02-18",
    "date": "2027-02-18",
    "year": 2027,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-02-23",
    "date": "2027-02-23",
    "year": 2027,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-02-25",
    "date": "2027-02-25",
    "year": 2027,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-03-02",
    "date": "2027-03-02",
    "year": 2027,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-03-04",
    "date": "2027-03-04",
    "year": 2027,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-03-09",
    "date": "2027-03-09",
    "year": 2027,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-03-11",
    "date": "2027-03-11",
    "year": 2027,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-03-16",
    "date": "2027-03-16",
    "year": 2027,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Afbud",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-03-18",
    "date": "2027-03-18",
    "year": 2027,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-03-23",
    "date": "2027-03-23",
    "year": 2027,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-03-25",
    "date": "2027-03-25",
    "year": 2027,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Afbud",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-03-30",
    "date": "2027-03-30",
    "year": 2027,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-04-01",
    "date": "2027-04-01",
    "year": 2027,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-04-06",
    "date": "2027-04-06",
    "year": 2027,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-04-08",
    "date": "2027-04-08",
    "year": 2027,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-04-13",
    "date": "2027-04-13",
    "year": 2027,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-04-15",
    "date": "2027-04-15",
    "year": 2027,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-04-20",
    "date": "2027-04-20",
    "year": 2027,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-04-22",
    "date": "2027-04-22",
    "year": 2027,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-04-27",
    "date": "2027-04-27",
    "year": 2027,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Afbud",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-04-29",
    "date": "2027-04-29",
    "year": 2027,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-05-04",
    "date": "2027-05-04",
    "year": 2027,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-05-06",
    "date": "2027-05-06",
    "year": 2027,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-05-11",
    "date": "2027-05-11",
    "year": 2027,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Afbud",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-05-13",
    "date": "2027-05-13",
    "year": 2027,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-05-18",
    "date": "2027-05-18",
    "year": 2027,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-05-20",
    "date": "2027-05-20",
    "year": 2027,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-05-25",
    "date": "2027-05-25",
    "year": 2027,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-05-27",
    "date": "2027-05-27",
    "year": 2027,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-06-01",
    "date": "2027-06-01",
    "year": 2027,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-06-03",
    "date": "2027-06-03",
    "year": 2027,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-06-08",
    "date": "2027-06-08",
    "year": 2027,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Afbud",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-06-10",
    "date": "2027-06-10",
    "year": 2027,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-06-15",
    "date": "2027-06-15",
    "year": 2027,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-06-17",
    "date": "2027-06-17",
    "year": 2027,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Afbud",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-06-22",
    "date": "2027-06-22",
    "year": 2027,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-06-24",
    "date": "2027-06-24",
    "year": 2027,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-06-29",
    "date": "2027-06-29",
    "year": 2027,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-07-01",
    "date": "2027-07-01",
    "year": 2027,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-07-06",
    "date": "2027-07-06",
    "year": 2027,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-07-08",
    "date": "2027-07-08",
    "year": 2027,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-07-13",
    "date": "2027-07-13",
    "year": 2027,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-07-15",
    "date": "2027-07-15",
    "year": 2027,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-07-20",
    "date": "2027-07-20",
    "year": 2027,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Afbud",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-07-22",
    "date": "2027-07-22",
    "year": 2027,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-07-27",
    "date": "2027-07-27",
    "year": 2027,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-07-29",
    "date": "2027-07-29",
    "year": 2027,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Afbud",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-08-03",
    "date": "2027-08-03",
    "year": 2027,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-08-05",
    "date": "2027-08-05",
    "year": 2027,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-08-10",
    "date": "2027-08-10",
    "year": 2027,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-08-12",
    "date": "2027-08-12",
    "year": 2027,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-08-17",
    "date": "2027-08-17",
    "year": 2027,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-08-19",
    "date": "2027-08-19",
    "year": 2027,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-08-24",
    "date": "2027-08-24",
    "year": 2027,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-08-26",
    "date": "2027-08-26",
    "year": 2027,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-08-31",
    "date": "2027-08-31",
    "year": 2027,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-09-02",
    "date": "2027-09-02",
    "year": 2027,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-09-07",
    "date": "2027-09-07",
    "year": 2027,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-09-09",
    "date": "2027-09-09",
    "year": 2027,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-09-14",
    "date": "2027-09-14",
    "year": 2027,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-09-16",
    "date": "2027-09-16",
    "year": 2027,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-09-21",
    "date": "2027-09-21",
    "year": 2027,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-09-23",
    "date": "2027-09-23",
    "year": 2027,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-09-28",
    "date": "2027-09-28",
    "year": 2027,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-09-30",
    "date": "2027-09-30",
    "year": 2027,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-10-05",
    "date": "2027-10-05",
    "year": 2027,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-10-07",
    "date": "2027-10-07",
    "year": 2027,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-10-12",
    "date": "2027-10-12",
    "year": 2027,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-10-14",
    "date": "2027-10-14",
    "year": 2027,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-10-19",
    "date": "2027-10-19",
    "year": 2027,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-10-21",
    "date": "2027-10-21",
    "year": 2027,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-10-26",
    "date": "2027-10-26",
    "year": 2027,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-10-28",
    "date": "2027-10-28",
    "year": 2027,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-11-02",
    "date": "2027-11-02",
    "year": 2027,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-11-04",
    "date": "2027-11-04",
    "year": 2027,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-11-09",
    "date": "2027-11-09",
    "year": 2027,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-11-11",
    "date": "2027-11-11",
    "year": 2027,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-11-16",
    "date": "2027-11-16",
    "year": 2027,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-11-18",
    "date": "2027-11-18",
    "year": 2027,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-11-23",
    "date": "2027-11-23",
    "year": 2027,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-11-25",
    "date": "2027-11-25",
    "year": 2027,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-11-30",
    "date": "2027-11-30",
    "year": 2027,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-12-02",
    "date": "2027-12-02",
    "year": 2027,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-12-07",
    "date": "2027-12-07",
    "year": 2027,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-12-09",
    "date": "2027-12-09",
    "year": 2027,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-12-14",
    "date": "2027-12-14",
    "year": 2027,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-12-16",
    "date": "2027-12-16",
    "year": 2027,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-12-21",
    "date": "2027-12-21",
    "year": 2027,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-12-23",
    "date": "2027-12-23",
    "year": 2027,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-12-28",
    "date": "2027-12-28",
    "year": 2027,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2027-12-30",
    "date": "2027-12-30",
    "year": 2027,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-01-04",
    "date": "2028-01-04",
    "year": 2028,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-01-06",
    "date": "2028-01-06",
    "year": 2028,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-01-11",
    "date": "2028-01-11",
    "year": 2028,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-01-13",
    "date": "2028-01-13",
    "year": 2028,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-01-18",
    "date": "2028-01-18",
    "year": 2028,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-01-20",
    "date": "2028-01-20",
    "year": 2028,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-01-25",
    "date": "2028-01-25",
    "year": 2028,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-01-27",
    "date": "2028-01-27",
    "year": 2028,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-02-01",
    "date": "2028-02-01",
    "year": 2028,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-02-03",
    "date": "2028-02-03",
    "year": 2028,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-02-08",
    "date": "2028-02-08",
    "year": 2028,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-02-10",
    "date": "2028-02-10",
    "year": 2028,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-02-15",
    "date": "2028-02-15",
    "year": 2028,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-02-17",
    "date": "2028-02-17",
    "year": 2028,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-02-22",
    "date": "2028-02-22",
    "year": 2028,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-02-24",
    "date": "2028-02-24",
    "year": 2028,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-02-29",
    "date": "2028-02-29",
    "year": 2028,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-03-02",
    "date": "2028-03-02",
    "year": 2028,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-03-07",
    "date": "2028-03-07",
    "year": 2028,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-03-09",
    "date": "2028-03-09",
    "year": 2028,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-03-14",
    "date": "2028-03-14",
    "year": 2028,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-03-16",
    "date": "2028-03-16",
    "year": 2028,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-03-21",
    "date": "2028-03-21",
    "year": 2028,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-03-23",
    "date": "2028-03-23",
    "year": 2028,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-03-28",
    "date": "2028-03-28",
    "year": 2028,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-03-30",
    "date": "2028-03-30",
    "year": 2028,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-04-04",
    "date": "2028-04-04",
    "year": 2028,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-04-06",
    "date": "2028-04-06",
    "year": 2028,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-04-11",
    "date": "2028-04-11",
    "year": 2028,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-04-13",
    "date": "2028-04-13",
    "year": 2028,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-04-18",
    "date": "2028-04-18",
    "year": 2028,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-04-20",
    "date": "2028-04-20",
    "year": 2028,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-04-25",
    "date": "2028-04-25",
    "year": 2028,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-04-27",
    "date": "2028-04-27",
    "year": 2028,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-05-02",
    "date": "2028-05-02",
    "year": 2028,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-05-04",
    "date": "2028-05-04",
    "year": 2028,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-05-09",
    "date": "2028-05-09",
    "year": 2028,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-05-11",
    "date": "2028-05-11",
    "year": 2028,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-05-16",
    "date": "2028-05-16",
    "year": 2028,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-05-18",
    "date": "2028-05-18",
    "year": 2028,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-05-23",
    "date": "2028-05-23",
    "year": 2028,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-05-25",
    "date": "2028-05-25",
    "year": 2028,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-05-30",
    "date": "2028-05-30",
    "year": 2028,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-06-01",
    "date": "2028-06-01",
    "year": 2028,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-06-06",
    "date": "2028-06-06",
    "year": 2028,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-06-08",
    "date": "2028-06-08",
    "year": 2028,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-06-13",
    "date": "2028-06-13",
    "year": 2028,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-06-15",
    "date": "2028-06-15",
    "year": 2028,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-06-20",
    "date": "2028-06-20",
    "year": 2028,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-06-22",
    "date": "2028-06-22",
    "year": 2028,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-06-27",
    "date": "2028-06-27",
    "year": 2028,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-06-29",
    "date": "2028-06-29",
    "year": 2028,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-07-04",
    "date": "2028-07-04",
    "year": 2028,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-07-06",
    "date": "2028-07-06",
    "year": 2028,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-07-11",
    "date": "2028-07-11",
    "year": 2028,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-07-13",
    "date": "2028-07-13",
    "year": 2028,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-07-18",
    "date": "2028-07-18",
    "year": 2028,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-07-20",
    "date": "2028-07-20",
    "year": 2028,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-07-25",
    "date": "2028-07-25",
    "year": 2028,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-07-27",
    "date": "2028-07-27",
    "year": 2028,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-08-01",
    "date": "2028-08-01",
    "year": 2028,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-08-03",
    "date": "2028-08-03",
    "year": 2028,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-08-08",
    "date": "2028-08-08",
    "year": 2028,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-08-10",
    "date": "2028-08-10",
    "year": 2028,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-08-15",
    "date": "2028-08-15",
    "year": 2028,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-08-17",
    "date": "2028-08-17",
    "year": 2028,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-08-22",
    "date": "2028-08-22",
    "year": 2028,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-08-24",
    "date": "2028-08-24",
    "year": 2028,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-08-29",
    "date": "2028-08-29",
    "year": 2028,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-08-31",
    "date": "2028-08-31",
    "year": 2028,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-09-05",
    "date": "2028-09-05",
    "year": 2028,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-09-07",
    "date": "2028-09-07",
    "year": 2028,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-09-12",
    "date": "2028-09-12",
    "year": 2028,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-09-14",
    "date": "2028-09-14",
    "year": 2028,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-09-19",
    "date": "2028-09-19",
    "year": 2028,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-09-21",
    "date": "2028-09-21",
    "year": 2028,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-09-26",
    "date": "2028-09-26",
    "year": 2028,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-09-28",
    "date": "2028-09-28",
    "year": 2028,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-10-03",
    "date": "2028-10-03",
    "year": 2028,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-10-05",
    "date": "2028-10-05",
    "year": 2028,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-10-10",
    "date": "2028-10-10",
    "year": 2028,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-10-12",
    "date": "2028-10-12",
    "year": 2028,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-10-17",
    "date": "2028-10-17",
    "year": 2028,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-10-19",
    "date": "2028-10-19",
    "year": 2028,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-10-24",
    "date": "2028-10-24",
    "year": 2028,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-10-26",
    "date": "2028-10-26",
    "year": 2028,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-10-31",
    "date": "2028-10-31",
    "year": 2028,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-11-02",
    "date": "2028-11-02",
    "year": 2028,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-11-07",
    "date": "2028-11-07",
    "year": 2028,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-11-09",
    "date": "2028-11-09",
    "year": 2028,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-11-14",
    "date": "2028-11-14",
    "year": 2028,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-11-16",
    "date": "2028-11-16",
    "year": 2028,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-11-21",
    "date": "2028-11-21",
    "year": 2028,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-11-23",
    "date": "2028-11-23",
    "year": 2028,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-11-28",
    "date": "2028-11-28",
    "year": 2028,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-11-30",
    "date": "2028-11-30",
    "year": 2028,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-12-05",
    "date": "2028-12-05",
    "year": 2028,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-12-07",
    "date": "2028-12-07",
    "year": 2028,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-12-12",
    "date": "2028-12-12",
    "year": 2028,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-12-14",
    "date": "2028-12-14",
    "year": 2028,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-12-19",
    "date": "2028-12-19",
    "year": 2028,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-12-21",
    "date": "2028-12-21",
    "year": 2028,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-12-26",
    "date": "2028-12-26",
    "year": 2028,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2028-12-28",
    "date": "2028-12-28",
    "year": 2028,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-01-02",
    "date": "2029-01-02",
    "year": 2029,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-01-04",
    "date": "2029-01-04",
    "year": 2029,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-01-09",
    "date": "2029-01-09",
    "year": 2029,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-01-11",
    "date": "2029-01-11",
    "year": 2029,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-01-16",
    "date": "2029-01-16",
    "year": 2029,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-01-18",
    "date": "2029-01-18",
    "year": 2029,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-01-23",
    "date": "2029-01-23",
    "year": 2029,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-01-25",
    "date": "2029-01-25",
    "year": 2029,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-01-30",
    "date": "2029-01-30",
    "year": 2029,
    "month": 1,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-02-01",
    "date": "2029-02-01",
    "year": 2029,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-02-06",
    "date": "2029-02-06",
    "year": 2029,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-02-08",
    "date": "2029-02-08",
    "year": 2029,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-02-13",
    "date": "2029-02-13",
    "year": 2029,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-02-15",
    "date": "2029-02-15",
    "year": 2029,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-02-20",
    "date": "2029-02-20",
    "year": 2029,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-02-22",
    "date": "2029-02-22",
    "year": 2029,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-02-27",
    "date": "2029-02-27",
    "year": 2029,
    "month": 2,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-03-01",
    "date": "2029-03-01",
    "year": 2029,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-03-06",
    "date": "2029-03-06",
    "year": 2029,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-03-08",
    "date": "2029-03-08",
    "year": 2029,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-03-13",
    "date": "2029-03-13",
    "year": 2029,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-03-15",
    "date": "2029-03-15",
    "year": 2029,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-03-20",
    "date": "2029-03-20",
    "year": 2029,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-03-22",
    "date": "2029-03-22",
    "year": 2029,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-03-27",
    "date": "2029-03-27",
    "year": 2029,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-03-29",
    "date": "2029-03-29",
    "year": 2029,
    "month": 3,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-04-03",
    "date": "2029-04-03",
    "year": 2029,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-04-05",
    "date": "2029-04-05",
    "year": 2029,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-04-10",
    "date": "2029-04-10",
    "year": 2029,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-04-12",
    "date": "2029-04-12",
    "year": 2029,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-04-17",
    "date": "2029-04-17",
    "year": 2029,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-04-19",
    "date": "2029-04-19",
    "year": 2029,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-04-24",
    "date": "2029-04-24",
    "year": 2029,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-04-26",
    "date": "2029-04-26",
    "year": 2029,
    "month": 4,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-05-01",
    "date": "2029-05-01",
    "year": 2029,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-05-03",
    "date": "2029-05-03",
    "year": 2029,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-05-08",
    "date": "2029-05-08",
    "year": 2029,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-05-10",
    "date": "2029-05-10",
    "year": 2029,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-05-15",
    "date": "2029-05-15",
    "year": 2029,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-05-17",
    "date": "2029-05-17",
    "year": 2029,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-05-22",
    "date": "2029-05-22",
    "year": 2029,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-05-24",
    "date": "2029-05-24",
    "year": 2029,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-05-29",
    "date": "2029-05-29",
    "year": 2029,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-05-31",
    "date": "2029-05-31",
    "year": 2029,
    "month": 5,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-06-05",
    "date": "2029-06-05",
    "year": 2029,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-06-07",
    "date": "2029-06-07",
    "year": 2029,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-06-12",
    "date": "2029-06-12",
    "year": 2029,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-06-14",
    "date": "2029-06-14",
    "year": 2029,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-06-19",
    "date": "2029-06-19",
    "year": 2029,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-06-21",
    "date": "2029-06-21",
    "year": 2029,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-06-26",
    "date": "2029-06-26",
    "year": 2029,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-06-28",
    "date": "2029-06-28",
    "year": 2029,
    "month": 6,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-07-03",
    "date": "2029-07-03",
    "year": 2029,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-07-05",
    "date": "2029-07-05",
    "year": 2029,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-07-10",
    "date": "2029-07-10",
    "year": 2029,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-07-12",
    "date": "2029-07-12",
    "year": 2029,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-07-17",
    "date": "2029-07-17",
    "year": 2029,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-07-19",
    "date": "2029-07-19",
    "year": 2029,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-07-24",
    "date": "2029-07-24",
    "year": 2029,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-07-26",
    "date": "2029-07-26",
    "year": 2029,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-07-31",
    "date": "2029-07-31",
    "year": 2029,
    "month": 7,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-08-02",
    "date": "2029-08-02",
    "year": 2029,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-08-07",
    "date": "2029-08-07",
    "year": 2029,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-08-09",
    "date": "2029-08-09",
    "year": 2029,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-08-14",
    "date": "2029-08-14",
    "year": 2029,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-08-16",
    "date": "2029-08-16",
    "year": 2029,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-08-21",
    "date": "2029-08-21",
    "year": 2029,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-08-23",
    "date": "2029-08-23",
    "year": 2029,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-08-28",
    "date": "2029-08-28",
    "year": 2029,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-08-30",
    "date": "2029-08-30",
    "year": 2029,
    "month": 8,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-09-04",
    "date": "2029-09-04",
    "year": 2029,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-09-06",
    "date": "2029-09-06",
    "year": 2029,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-09-11",
    "date": "2029-09-11",
    "year": 2029,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-09-13",
    "date": "2029-09-13",
    "year": 2029,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-09-18",
    "date": "2029-09-18",
    "year": 2029,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-09-20",
    "date": "2029-09-20",
    "year": 2029,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-09-25",
    "date": "2029-09-25",
    "year": 2029,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-09-27",
    "date": "2029-09-27",
    "year": 2029,
    "month": 9,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-10-02",
    "date": "2029-10-02",
    "year": 2029,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-10-04",
    "date": "2029-10-04",
    "year": 2029,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-10-09",
    "date": "2029-10-09",
    "year": 2029,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-10-11",
    "date": "2029-10-11",
    "year": 2029,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-10-16",
    "date": "2029-10-16",
    "year": 2029,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-10-18",
    "date": "2029-10-18",
    "year": 2029,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-10-23",
    "date": "2029-10-23",
    "year": 2029,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-10-25",
    "date": "2029-10-25",
    "year": 2029,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-10-30",
    "date": "2029-10-30",
    "year": 2029,
    "month": 10,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-11-01",
    "date": "2029-11-01",
    "year": 2029,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-11-06",
    "date": "2029-11-06",
    "year": 2029,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-11-08",
    "date": "2029-11-08",
    "year": 2029,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-11-13",
    "date": "2029-11-13",
    "year": 2029,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-11-15",
    "date": "2029-11-15",
    "year": 2029,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-11-20",
    "date": "2029-11-20",
    "year": 2029,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-11-22",
    "date": "2029-11-22",
    "year": 2029,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-11-27",
    "date": "2029-11-27",
    "year": 2029,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-11-29",
    "date": "2029-11-29",
    "year": 2029,
    "month": 11,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-12-04",
    "date": "2029-12-04",
    "year": 2029,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-12-06",
    "date": "2029-12-06",
    "year": 2029,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-12-11",
    "date": "2029-12-11",
    "year": 2029,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-12-13",
    "date": "2029-12-13",
    "year": 2029,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-12-18",
    "date": "2029-12-18",
    "year": 2029,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-12-20",
    "date": "2029-12-20",
    "year": 2029,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-12-25",
    "date": "2029-12-25",
    "year": 2029,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  },
  {
    "id": "2029-12-27",
    "date": "2029-12-27",
    "year": 2029,
    "month": 12,
    "title": "Ordinær træning",
    "time": "18:30 – 20:30",
    "location": "Arenavej 1, Holbæk",
    "is_holiday": false,
    "responsible": "Ikke tildelt",
    "note": "",
    "attendance": {
      "Alexander": "Kommer",
      "Tobias": "Kommer",
      "Alesandro": "Kommer",
      "Casper": "Kommer",
      "Peter": "Kommer",
      "Lucas": "Kommer"
    }
  }
];
