// Madrid Total 2026/27. Scores stored as [Madrid, rival]; venues determine display order.
const DATA = {
  "venues": {
    "Liga-2": "home",
    "Liga-3": "home",
    "UCL-1": "home",
    "Liga-5": "home",
    "Liga-8": "home",
    "Liga-9": "home",
    "UCL-3": "home",
    "Liga-13": "home",
    "UCL-5": "home",
    "Liga-16": "home",
    "Liga-1": "away",
    "Liga-4": "away",
    "Liga-6": "away",
    "UCL-2": "away",
    "Liga-10": "away",
    "Liga-11": "away",
    "UCL-4": "away",
    "Liga-12": "away",
    "Liga-23": "away",
    "Liga-15": "away",
    "UCL-6": "away",
    "Liga-17": "away"
  },
  "scores": {
    "Liga-1": [
      2,
      1
    ],
    "Liga-2": [
      4,
      1
    ],
    "Liga-3": [
      4,
      0
    ],
    "Liga-4": [
      0,
      1
    ],
    "UCL-1": [
      2,
      1
    ],
    "Liga-5": [
      4,
      1
    ],
    "Liga-6": [
      3,
      2
    ],
    "Liga-8": [
      1,
      0
    ],
    "UCL-2": [
      4,
      3
    ],
    "Liga-9": [
      4,
      1
    ],
    "UCL-3": [
      4,
      1
    ],
    "Liga-10": [
      2,
      1
    ],
    "Liga-11": [
      3,
      0
    ],
    "UCL-4": [
      3,
      2
    ],
    "Liga-12": [
      3,
      0
    ],
    "Liga-13": [
      2,
      1
    ],
    "UCL-5": [
      5,
      1
    ],
    "Liga-23": [
      4,
      0
    ],
    "Liga-15": [
      1,
      1
    ],
    "UCL-6": [
      4,
      2
    ],
    "Liga-16": [
      5,
      0
    ],
    "Liga-17": [
      3,
      0
    ]
  },
  "players": [
    "Arda Güler",
    "Kylian Mbappé",
    "Jude Bellingham",
    "Yan Diomande",
    "Fede Valverde",
    "Endrick"
  ],
  "matches": [
    [
      "Liga",
      1,
      "Espanyol",
      2,
      "22 ago"
    ],
    [
      "Liga",
      2,
      "Real Sociedad",
      1,
      "26 ago"
    ],
    [
      "Liga",
      3,
      "Málaga",
      2,
      "30 ago"
    ],
    [
      "Liga",
      4,
      "Betis",
      0,
      "4 sep"
    ],
    [
      "UCL",
      1,
      "Inter",
      4,
      "8 sep"
    ],
    [
      "Liga",
      5,
      "Rayo",
      2,
      "12 sep"
    ],
    [
      "Liga",
      6,
      "Elche",
      0,
      "15 sep"
    ],
    [
      "Liga",
      8,
      "Villarreal",
      3,
      "10 oct"
    ],
    [
      "UCL",
      2,
      "Roma",
      5,
      "14 oct"
    ],
    [
      "Liga",
      9,
      "Sevilla",
      1,
      "18 oct"
    ],
    [
      "UCL",
      3,
      "Leipzig",
      1,
      "21 oct"
    ],
    [
      "Liga",
      10,
      "Barcelona",
      1,
      "25 oct"
    ],
    [
      "Liga",
      11,
      "Racing",
      3,
      "1 nov"
    ],
    [
      "UCL",
      4,
      "AEK",
      2,
      "4 nov"
    ],
    [
      "Liga",
      12,
      "Valencia",
      0,
      "7 nov"
    ],
    [
      "Liga",
      13,
      "Celta",
      2,
      "21 nov"
    ],
    [
      "UCL",
      5,
      "PSV",
      1,
      "24 nov"
    ],
    [
      "Liga",
      23,
      "Real Sociedad",
      0,
      "2 dic"
    ],
    [
      "Liga",
      15,
      "Athletic Club",
      0,
      "6 dic"
    ],
    [
      "UCL",
      6,
      "Arsenal",
      1,
      "9 dic"
    ],
    [
      "Liga",
      16,
      "Osasuna",
      0,
      "13 dic"
    ],
    [
      "Liga",
      17,
      "RC Deportivo",
      1,
      "20 dic"
    ]
  ],
  "fronts": {
    "5": "assets/mt-redesign/img/face-e89431911ae414.webp",
    "8": "assets/mt-redesign/img/face-459cf2dcedfd01.webp",
    "9": "assets/mt-redesign/img/face-7514bbd60593b0.webp",
    "10": "assets/mt-redesign/img/face-bf258d00e945c7.webp",
    "15": "assets/mt-redesign/img/face-8bab96055a5dc8.webp",
    "25": "assets/mt-redesign/img/face-b68b57e47a6719.webp"
  },
  "portraits": {
    "5": "assets/mt-redesign/img/player-1ba0cb2ea1b376.webp",
    "8": "assets/mt-redesign/img/player-73d557601d5462.webp",
    "9": "assets/mt-redesign/img/player-20466b18ba21b4.webp",
    "10": "assets/mt-redesign/img/player-d4d8e399b66f62.webp",
    "15": "assets/mt-redesign/img/player-80ec82fad6ec50.webp",
    "25": "assets/mt-redesign/img/player-045eb26fb54f27.webp"
  },
  "logos": {
    "Espanyol": "assets/mt-redesign/img/logo-7a303289b8f3f4.webp",
    "Real Sociedad": "assets/mt-redesign/img/logo-1e5599eebb9568.webp",
    "Málaga": "assets/mt-redesign/img/logo-35cb1f588909d9.webp",
    "Betis": "assets/mt-redesign/img/logo-acf2762fe73c1f.webp",
    "Inter": "assets/mt-redesign/img/logo-9449fa053d2c37.webp",
    "Rayo": "assets/mt-redesign/img/logo-fa7dffeebd0a9d.webp",
    "Elche": "assets/mt-redesign/img/logo-51f1a378b210a8.webp",
    "Villarreal": "assets/mt-redesign/img/logo-f8d83ea3a89e3a.webp",
    "Roma": "assets/mt-redesign/img/logo-5046954df7c35c.webp",
    "Sevilla": "assets/mt-redesign/img/logo-2a1c68cf99989a.webp",
    "Leipzig": "assets/mt-redesign/img/logo-290c20895b7195.webp",
    "Barcelona": "assets/mt-redesign/img/logo-2db8e4cbe1240a.webp",
    "Racing": "assets/mt-redesign/img/logo-6bb89955aa3cc3.webp",
    "AEK": "assets/mt-redesign/img/logo-2e7e70170536ed.webp",
    "Valencia": "assets/mt-redesign/img/logo-c066a311a10299.webp",
    "Celta": "assets/mt-redesign/img/logo-9364141ccb03c3.webp",
    "PSV": "assets/mt-redesign/img/logo-02e6eb7626d14d.webp",
    "Athletic Club": "assets/mt-redesign/img/logo-796526f1ddb7c6.webp",
    "Arsenal": "assets/mt-redesign/img/logo-547a586e283707.webp",
    "Osasuna": "assets/mt-redesign/img/logo-eef4055d1e99f3.webp",
    "Liga": "assets/mt-redesign/img/logo-79084ad695f693.webp",
    "UCL": "assets/mt-redesign/img/logo-a5a706fb444112.webp",
    "RC Deportivo": "assets/mt-redesign/img/logo-rc-deportivo.webp"
  },
  "ids": [
    15,
    10,
    5,
    25,
    8,
    9
  ],
  "assets": {
    "brand": "assets/mt-redesign/img/brand-c21c368cb57cb4.webp",
    "hero": "assets/mt-redesign/img/hero-07b47805cd43eb.webp",
    "handshake": "assets/mt-redesign/img/handshake-f93077a1bdfcbf.webp",
    "mourinho": "assets/mt-redesign/img/mourinho-7519bff75bede5.webp",
    "rmCrest": "assets/mt-redesign/img/rmCrest-6f5010b442e911.webp",
    "aboutSecond": "assets/mt-redesign/img/album-aboutsecond-d1870f4e1617.webp",
    "aboutCristiano": "assets/mt-redesign/img/aboutCristiano-1602d6a062aea8.webp",
    "aboutFans": "assets/mt-redesign/img/aboutFans-03fc475d403520.webp",
    "liveCover": "assets/mt-redesign/img/liveCover-5164381b5d2e85.webp",
    "coachBrandOriginal": "assets/mt-redesign/img/coachBrandOriginal-d0061f0d9c4c72.webp"
  },
  "proofFaces": {
    "kroos": "assets/mt-redesign/img/kroos-6959c8dbf8c5d6.webp",
    "ramos": "assets/mt-redesign/img/impact-58e1a052e6b883.webp",
    "mora": "assets/mt-redesign/img/impact-105b9c6bdf2084.webp",
    "luka": "assets/mt-redesign/img/impact-be4caa0036ddd3.webp",
    "jude": "assets/mt-redesign/img/face-e89431911ae414.webp",
    "rodrygo": "assets/mt-redesign/img/impact-79738ca6fa489c.webp",
    "vini": "assets/mt-redesign/img/impact-21082d8f16d4e8.webp",
    "brahim": "assets/mt-redesign/img/brahim-876c598e022d1c.webp",
    "fatima": "assets/mt-redesign/img/impact-fatima-90a5dcf23fd2.jpg",
    "joselu": "assets/mt-redesign/img/impact-joselu-3c7ad5a27695.jpg",
    "courtois": "assets/mt-redesign/img/impact-courtois-fe32f11a1e0e.jpg",
    "marcelo": "assets/mt-redesign/img/impact-marcelo-b434d2d9fb02.jpg",
    "djmariio": "assets/mt-redesign/img/impact-djmariio-fec1fe9532bb.jpg"
  },
  "mvpMT": [
    [
      "Liga",
      16,
      "Osasuna",
      0,
      "13 dic"
    ],
    [
      "Liga",
      17,
      "RC Deportivo",
      3,
      "20 dic"
    ]
  ],
  "mvpComunidad": [
    [
      "Liga",
      17,
      "RC Deportivo",
      3,
      "20 dic",
      {
        "percent": 35,
        "votes": 776,
        "url": "https://x.com/madrid_total2/status/2134768325242871857?a=Wk7ip2LyAB-3LcE4Ir0&s=46",
        "text": "Quién es para ti el MVP DEL REAL MADRID VS CORUÑA:",
        "options": [
          [
            "Yan Diomande",
            35
          ],
          [
            "Kylian Mbappé",
            31
          ],
          [
            "Thibaut Courtois",
            24
          ],
          [
            "Jude Bellingham",
            10
          ]
        ]
      }
    ]
  ],
  "coach": {
    "name": "José Mourinho",
    "period": "Agosto de 2026 – actualidad",
    "games": 25,
    "wins": 21,
    "draws": 1,
    "losses": 3,
    "gf": 72,
    "ga": 25,
    "clean": 7,
    "highlights": [
      [
        "Barcelona",
        "Victoria en El Clásico",
        "Camp Nou"
      ],
      [
        "Arsenal",
        "Victoria ante Arsenal",
        "Emirates Stadium"
      ],
      [
        "UCL",
        "Paso perfecto",
        "Champions League"
      ]
    ]
  },
  "experiences": [
    {
      "home": "Portugal",
      "away": "Uzbekistán",
      "score": "5 – 0",
      "date": "2026-06-23",
      "venue": "Estadio de Houston · Houston, EE. UU.",
      "title": "Primera vez que vi un gol de Cristiano Ronaldo en persona y fueron dos",
      "competition": "Mundial 2026 · Fase de grupos",
      "note": "Fue la primera vez que vi a Cristiano Ronaldo marcar un gol en vivo y, gracias a Dios, marcó dos. Vi en persona los goles 974 y 975 de su carrera.",
      "photos": [
        "assets/mt-redesign/img/liveCover-5164381b5d2e85.webp"
      ],
      "compKey": "world",
      "fanKey": "cr7",
      "fanName": "Cristiano Ronaldo",
      "milestone": true,
      "goals": {
        "home": [
          "Cristiano Ronaldo 6′, 39′",
          "Nuno Mendes 17′",
          "Abduvohid Nematov 60′ (autogol)",
          "Rafael Leão 87′"
        ],
        "away": []
      },
      "source": "https://fdp.fifa.org/assetspublic/ce281/r12512/pdf/FullTimeMatchReport-English.pdf"
    },
    {
      "home": "Portugal",
      "away": "RD Congo",
      "score": "1 – 1",
      "date": "2026-06-17",
      "venue": "Estadio de Houston · Houston, EE. UU.",
      "title": "Vi a Cristiano Ronaldo en el Mundial",
      "competition": "Mundial 2026 · Fase de grupos",
      "note": "Otra experiencia viendo a Cristiano en directo.",
      "photos": [
        "assets/mt-redesign/img/album-2026-06-17-1-ba0c12d74814.webp"
      ],
      "compKey": "world",
      "fanKey": "cr7",
      "fanName": "Cristiano Ronaldo",
      "goals": {
        "home": [
          "João Neves 6′"
        ],
        "away": [
          "Yoane Wissa 45+5′"
        ]
      },
      "source": "https://www.fifa.com/pt/tournaments/mens/worldcup/canadamexicousa2026/articles/portugal-rd-congo-melhores-momentos-resumo-grupo-k"
    },
    {
      "home": "Pumas",
      "away": "Cruz Azul",
      "score": "1 – 2",
      "date": "2026-05-24",
      "venue": "Estadio Olímpico Universitario · CDMX",
      "title": "La final de Pumas en CU",
      "competition": "Liga MX · Final del Clausura 2026 (vuelta)",
      "note": "Viví la final desde las gradas de Ciudad Universitaria.",
      "photos": [
        "assets/mt-redesign/img/album-2026-05-24-1-c48baa29bf8f.webp"
      ],
      "compKey": "mx",
      "fanKey": "pumas",
      "fanName": "Pumas UNAM",
      "goals": {
        "home": [
          "Robert Morales 31′"
        ],
        "away": [
          "Rubén Duarte 54′ (autogol)",
          "Rodolfo Rotondi 90+5′"
        ]
      },
      "source": "https://cfcruzazul.com/cronica-pumas-cruz-azul-liga-mx-final-vuelta-cl26/"
    },
    {
      "home": "Real Madrid",
      "away": "Rayo Vallecano",
      "score": "2 – 1",
      "date": "2026-02-01",
      "venue": "Santiago Bernabéu · Madrid, España",
      "title": "El Real Madrid en el Bernabéu",
      "competition": "LaLiga · Jornada 22",
      "compKey": "Liga",
      "fanKey": "rm",
      "fanName": "Real Madrid",
      "photos": [
        "assets/mt-redesign/img/album-2026-02-01-1-70d000f50bb8.webp",
        "assets/mt-redesign/img/album-2026-02-01-2-b33986efb956.webp"
      ],
      "goals": {
        "home": [
          "Vinícius Jr. 15′",
          "Kylian Mbappé 90+10′ (penal)"
        ],
        "away": [
          "Jorge de Frutos 49′"
        ]
      },
      "source": "https://www.laliga.com/es-MX/partido/temporada-2025-2026-laliga-ea-sports-real-madrid-rayo-vallecano-22"
    },
    {
      "home": "Real Madrid",
      "away": "Mónaco",
      "score": "6 – 1",
      "date": "2026-01-20",
      "venue": "Santiago Bernabéu · Madrid, España",
      "title": "Mi primer partido de Champions League",
      "competition": "Champions League · Jornada 7",
      "compKey": "UCL",
      "fanKey": "rm",
      "fanName": "Real Madrid",
      "photos": [
        "assets/mt-redesign/img/album-aboutsecond-d1870f4e1617.webp",
        "assets/mt-redesign/img/album-2026-01-20-2-4bc92d379f70.webp",
        "assets/mt-redesign/img/album-2026-01-20-3-089160c065fb.webp"
      ],
      "goals": {
        "home": [
          "Kylian Mbappé 5′, 26′",
          "Franco Mastantuono 51′",
          "Thilo Kehrer 55′ (autogol)",
          "Vinícius Jr. 63′",
          "Jude Bellingham 80′"
        ],
        "away": [
          "Jordan Teze 72′"
        ]
      },
      "source": "https://www.uefa.com/newsfiles/UCL/2026/2046011_TS.pdf"
    },
    {
      "home": "Real Madrid",
      "away": "Levante",
      "score": "2 – 0",
      "date": "2026-01-17",
      "venue": "Santiago Bernabéu · Madrid, España",
      "title": "El Real Madrid en el Bernabéu",
      "competition": "LaLiga · Jornada 20",
      "compKey": "Liga",
      "fanKey": "rm",
      "fanName": "Real Madrid",
      "photos": [
        "assets/mt-redesign/img/album-2026-01-17-1-410fa229e669.webp"
      ],
      "goals": {
        "home": [
          "Kylian Mbappé 58′ (penal)",
          "Raúl Asencio 65′"
        ],
        "away": []
      },
      "source": "https://www.laliga.com/partido/temporada-2025-2026-laliga-ea-sports-real-madrid-levante-ud-20"
    },
    {
      "home": "Salzburg",
      "away": "Real Madrid",
      "score": "0 – 3",
      "date": "2025-06-26",
      "venue": "Lincoln Financial Field · Philadelphia, EE. UU.",
      "title": "El Real Madrid en el Mundial de Clubes",
      "competition": "Mundial de Clubes 2025 · Fase de grupos",
      "note": "Una noche de Mundial de Clubes bajo la lluvia en Philadelphia.",
      "compKey": "clubworld",
      "fanKey": "rm",
      "fanName": "Real Madrid",
      "photos": [
        "assets/mt-atlas/phil-1.webp",
        "assets/mt-atlas/phil-2.webp",
        "assets/mt-atlas/phil-3.webp"
      ],
      "goals": {
        "home": [],
        "away": [
          "Vinícius Jr. 40′",
          "Federico Valverde 45+3′",
          "Gonzalo García 84′"
        ]
      },
      "source": "https://www.fifa.com/es/articles/real-madrid-salzburgo-goles-resultado-resumen-video"
    }
  ],
  "mvpPortraitsHD": {
    "5": "https://assets.realmadrid.com/is/image/realmadrid/BELLINGHAM_POSE_1500X2000?wid=1500&fmt=webp&qlt=92",
    "8": "https://assets.realmadrid.com/is/image/realmadrid/VALVERDE_POSE_1500X2000?wid=1500&fmt=webp&qlt=92",
    "9": "https://assets.realmadrid.com/is/image/realmadrid/ENDRICK_POSE_1500X2000?wid=1500&fmt=webp&qlt=92",
    "10": "https://assets.realmadrid.com/is/image/realmadrid/MBAPPE_POSE_1500X2000?wid=1500&fmt=webp&qlt=92",
    "15": "https://assets.realmadrid.com/is/image/realmadrid/ARDA_POSE_1500X2000?wid=1500&fmt=webp&qlt=92",
    "25": "https://assets.realmadrid.com/is/image/realmadrid/YAN-DIOMANDE_POSE_1500X2000?wid=1500&fmt=webp&qlt=92"
  },
  "galleryLogos": {
    "world": "assets/mt-redesign/img/album-world-d123db87c3f4.png",
    "mx": "assets/mt-redesign/img/album-mx-a8d1b93f74bd.png",
    "pumas": "assets/mt-redesign/img/album-pumas-772c6a93b570.png",
    "cr7": "assets/mt-redesign/img/aboutCristiano-1602d6a062aea8.webp",
    "clubworld": "assets/mt-atlas/clubworld25.png"
  }
};
