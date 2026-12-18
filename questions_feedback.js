questions = [
    //Valid questionTypes: customNumber, smallSelection, bigSelection, customText
    {
    "id": 1,
    "question": "Comment vous situez-vous sur le plan économique et institutionnel ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Gauche autoritaire",
        "color": "#990000",
        "effect": "AuthLeft"
        },
        {
        "label": "Droite autoritaire",
        "color": "#003399",
        "effect": "AuthRight"
        },
        {
        "label": "Centre",
        "color": "#999999",
        "effect": "Centrist"
        },
        {
        "label": "Gauche libertaire",
        "color": "#339900",
        "effect": "LibLeft"
        },
        {
        "label": "Droite libertaire",
        "color": "#999900",
        "effect": "LibRight"
        },
        {
        "label": "Sans étiquette / Ne sait pas",
        "color": "#999999",
        "effect": null
        }]
    },
    {
    "id": 2,
    "question": "Comment vous situez-vous sur les grands clivages politiques français ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Autoritaire",
        "color": "#6d4cb0",
        "effect": "Auth"
        },
        {
        "label": "Plutôt à droite",
        "color": "#4c96af",
        "effect": "Right"
        },
        {
        "label": "Centrisme",
        "color": "#999999",
        "effect": "Centrist"
        },
        {
        "label": "Plutôt à gauche",
        "color": "#af4c4c",
        "effect": "Left"
        },
        {
        "label": "Libertaire",
        "color": "#4caf50",
        "effect": "Lib"
        },
        {
        "label": "Sans étiquette / Ne sait pas",
        "color": "#999999",
        "effect": null
        }]
    },
    {
    "id": 3,
    "question": "Comment vous situez-vous sur les questions socioculturelles ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Très progressiste",
        "color": "#1b5e20",
        "effect": 3
        },
        {
        "label": "Progressiste",
        "color": "#4caf50",
        "effect": 2
        },
        {
        "label": "Plutôt progressiste",
        "color": "#7ae67e",
        "effect": 1
        },
        {
        "label": "Neutre",
        "color": "#a9a9a9",
        "effect": 0
        },
        {
        "label": "Plutôt conservateur",
        "color": "#7acbe6",
        "effect": -1
        },
        {
        "label": "Conservateur",
        "color": "#4c96af",
        "effect": -2
        },
        {
        "label": "Très conservateur",
        "color": "#1b4e5e",
        "effect": -3
        },
        {
        "label": "Ne sait pas / Refuse",
        "color": "#a9a9a9",
        "effect": null
        }]
    },
    {
    "id": 4,
    "question": "Comment vous situez-vous sur les questions économiques ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Très à droite",
        "color": "#5e5e1b",
        "effect": 3
        },
        {
        "label": "À droite",
        "color": "#afaf4c",
        "effect": 2
        },
        {
        "label": "Plutôt à droite",
        "color": "#d1d16d",
        "effect": 1
        },
        {
        "label": "Neutre",
        "color": "#a9a9a9",
        "effect": 0
        },
        {
        "label": "Plutôt à gauche",
        "color": "#e67a7a",
        "effect": -1
        },
        {
        "label": "À gauche",
        "color": "#af4c4c",
        "effect": -2
        },
        {
        "label": "Très à gauche",
        "color": "#5e1b1b",
        "effect": -3
        },
        {
        "label": "Ne sait pas / Refuse",
        "color": "#a9a9a9",
        "effect": null
        }]
    },
    {
    "id": 5,
    "question": "Comment vous situez-vous sur le rôle de l'État et l'autorité ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Très autoritaire",
        "color": "#321b5e",
        "effect": 3
        },
        {
        "label": "Autoritaire",
        "color": "#6d4cb0",
        "effect": 2
        },
        {
        "label": "Plutôt autoritaire",
        "color": "#9e7ae6",
        "effect": 1
        },
        {
        "label": "Neutre",
        "color": "#a9a9a9",
        "effect": 0
        },
        {
        "label": "Plutôt libertaire",
        "color": "#7ae683",
        "effect": -1
        },
        {
        "label": "Libertaire",
        "color": "#4cb054",
        "effect": -2
        },
        {
        "label": "Très libertaire",
        "color": "#1b5e21",
        "effect": -3
        },
        {
        "label": "Ne sait pas / Refuse",
        "color": "#a9a9a9",
        "effect": null
        }]
    },
    {
    "id": 6,
    "question": "Quelle étiquette donneriez-vous à votre idéologie ?",
    "questionType": "customText"
    },
    {
    "id": 7,
    "question": "Quel est votre genre ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Homme",
        "color": "#003399",
        "effect": "Male"
        },
        {
        "label": "Femme",
        "color": "#990000",
        "effect": "Female"
        },
        {
        "label": "Femme vers homme",
        "color": "#7acbe6",
        "effect": "FtM"
        },
        {
        "label": "Homme vers femme",
        "color": "#e67a7a",
        "effect": "FtM"
        },
        {
        "label": "Autre",
        "color": "#6d4cb0",
        "effect": "Other"
        },
        {
        "label": "Refuse de répondre",
        "color": "#999999",
        "effect": null
        }]
    },
    {
    "id": 8,
    "question": "Quel âge avez-vous ? (13-99)",
    "questionType": "customNumber",
    "range":[13,99]
    },
    {
    "id": 9,
    "question": "À quelle religion ou philosophie religieuse vous rattachez-vous ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Agnostique",
        "color": "#4c96af",
        "effect": "Agnostic"
        },
        {
        "label": "Athée",
        "color": "#4c96af",
        "effect": "Atheist"
        },
        {
        "label": "Christianisme",
        "color": "#afaf4c",
        "effect": "Christian"
        },
        {
        "label": "Islam",
        "color": "#4caf50",
        "effect": "Islam"
        },
        {
        "label": "Bouddhisme",
        "color": "#afaf4c",
        "effect": "Buddhist"
        },
        {
        "label": "Paganisme",
        "color": "#af4c4c",
        "effect": "Pagan"
        },
        {
        "label": "Autre",
        "color": "#6d4cb0",
        "effect": "Other"
        },
        {
        "label": "Ne sait pas / Refuse",
        "color": "#999999",
        "effect": null
        }]
    },
    {
    "id": 10,
    "question": "Dans quel pays habitez-vous ?",
    "questionType": "bigSelection",
    "answers": {"AF":"Afghanistan","AX":"\u00c5land Islands","AL":"Albania","DZ":"Algeria","AS":"American Samoa","AD":"Andorra","AO":"Angola","AI":"Anguilla","AQ":"Antarctica","AG":"Antigua & Barbuda","AR":"Argentina","AM":"Armenia","AW":"Aruba","AU":"Australia","AT":"Austria","AZ":"Azerbaijan","BS":"Bahamas","BH":"Bahrain","BD":"Bangladesh","BB":"Barbados","BY":"Belarus","BE":"Belgium","BZ":"Belize","BJ":"Benin","BM":"Bermuda","BT":"Bhutan","BO":"Bolivia","BA":"Bosnia & Herzegovina","BW":"Botswana","BV":"Bouvet Island","BR":"Brazil","IO":"British Indian Ocean Territory","VG":"British Virgin Islands","BN":"Brunei","BG":"Bulgaria","BF":"Burkina Faso","BI":"Burundi","KH":"Cambodia","CM":"Cameroon","CA":"Canada","CV":"Cape Verde","BQ":"Caribbean Netherlands","KY":"Cayman Islands","CF":"Central African Republic","TD":"Chad","CL":"Chile","CN":"China","CX":"Christmas Island","CC":"Cocos (Keeling) Islands","CO":"Colombia","KM":"Comoros","CG":"Congo - Brazzaville","CD":"Congo - Kinshasa","CK":"Cook Islands","CR":"Costa Rica","CI":"C\u00f4te d\u2019Ivoire","HR":"Croatia","CU":"Cuba","CW":"Cura\u00e7ao","CY":"Cyprus","CZ":"Czechia","DK":"Denmark","DJ":"Djibouti","DM":"Dominica","DO":"Dominican Republic","EC":"Ecuador","EG":"Egypt","SV":"El Salvador","GQ":"Equatorial Guinea","ER":"Eritrea","EE":"Estonia","SZ":"Eswatini","ET":"Ethiopia","FK":"Falkland Islands","FO":"Faroe Islands","FJ":"Fiji","FI":"Finland","FR":"France","GF":"French Guiana","PF":"French Polynesia","TF":"French Southern Territories","GA":"Gabon","GM":"Gambia","GE":"Georgia","DE":"Germany","GH":"Ghana","GI":"Gibraltar","GR":"Greece","GL":"Greenland","GD":"Grenada","GP":"Guadeloupe","GU":"Guam","GT":"Guatemala","GG":"Guernsey","GN":"Guinea","GW":"Guinea-Bissau","GY":"Guyana","HT":"Haiti","HM":"Heard & McDonald Islands","HN":"Honduras","HK":"Hong Kong SAR China","HU":"Hungary","IS":"Iceland","IN":"India","ID":"Indonesia","IR":"Iran","IQ":"Iraq","IE":"Ireland","IM":"Isle of Man","IL":"Israel","IT":"Italy","JM":"Jamaica","JP":"Japan","JE":"Jersey","JO":"Jordan","KZ":"Kazakhstan","KE":"Kenya","KI":"Kiribati","KW":"Kuwait","KG":"Kyrgyzstan","LA":"Laos","LV":"Latvia","LB":"Lebanon","LS":"Lesotho","LR":"Liberia","LY":"Libya","LI":"Liechtenstein","LT":"Lithuania","LU":"Luxembourg","MO":"Macao SAR China","MG":"Madagascar","MW":"Malawi","MY":"Malaysia","MV":"Maldives","ML":"Mali","MT":"Malta","MH":"Marshall Islands","MQ":"Martinique","MR":"Mauritania","MU":"Mauritius","YT":"Mayotte","MX":"Mexico","FM":"Micronesia","MD":"Moldova","MC":"Monaco","MN":"Mongolia","ME":"Montenegro","MS":"Montserrat","MA":"Morocco","MZ":"Mozambique","MM":"Myanmar (Burma)","NA":"Namibia","NR":"Nauru","NP":"Nepal","NL":"Netherlands","NC":"New Caledonia","NZ":"New Zealand","NI":"Nicaragua","NE":"Niger","NG":"Nigeria","NU":"Niue","NF":"Norfolk Island","KP":"North Korea","MK":"North Macedonia","MP":"Northern Mariana Islands","NO":"Norway","OM":"Oman","PK":"Pakistan","PW":"Palau","PS":"Palestinian Territories","PA":"Panama","PG":"Papua New Guinea","PY":"Paraguay","PE":"Peru","PH":"Philippines","PN":"Pitcairn Islands","PL":"Poland","PT":"Portugal","PR":"Puerto Rico","QA":"Qatar","RE":"R\u00e9union","RO":"Romania","RU":"Russia","RW":"Rwanda","WS":"Samoa","SM":"San Marino","ST":"S\u00e3o Tom\u00e9 & Pr\u00edncipe","SA":"Saudi Arabia","SN":"Senegal","RS":"Serbia","SC":"Seychelles","SL":"Sierra Leone","SG":"Singapore","SX":"Sint Maarten","SK":"Slovakia","SI":"Slovenia","SB":"Solomon Islands","SO":"Somalia","ZA":"South Africa","GS":"South Georgia & South Sandwich Islands","KR":"South Korea","SS":"South Sudan","ES":"Spain","LK":"Sri Lanka","BL":"St. Barth\u00e9lemy","SH":"St. Helena","KN":"St. Kitts & Nevis","LC":"St. Lucia","MF":"St. Martin","PM":"St. Pierre & Miquelon","VC":"St. Vincent & Grenadines","SD":"Sudan","SR":"Suriname","SJ":"Svalbard & Jan Mayen","SE":"Sweden","CH":"Switzerland","SY":"Syria","TW":"Taiwan","TJ":"Tajikistan","TZ":"Tanzania","TH":"Thailand","TL":"Timor-Leste","TG":"Togo","TK":"Tokelau","TO":"Tonga","TT":"Trinidad & Tobago","TN":"Tunisia","TR":"Turkey","TM":"Turkmenistan","TC":"Turks & Caicos Islands","TV":"Tuvalu","UM":"U.S. Outlying Islands","VI":"U.S. Virgin Islands","UG":"Uganda","UA":"Ukraine","AE":"United Arab Emirates","GB":"United Kingdom","US":"United States","UY":"Uruguay","UZ":"Uzbekistan","VU":"Vanuatu","VA":"Vatican City","VE":"Venezuela","VN":"Vietnam","WF":"Wallis & Futuna","EH":"Western Sahara","YE":"Yemen","ZM":"Zambia","ZW":"Zimbabwe"}
    },
    {
    "id": 11,
    "question": "Vous orientez-vous davantage vers les sciences ou vers les sciences humaines ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Sciences",
        "color": "#4c96af",
        "effect": 2
        },
        {
        "label": "Plutôt sciences",
        "color": "#7acbe6",
        "effect": 1
        },
        {
        "label": "Les deux",
        "color": "#a9a9a9",
        "effect": 0
        },
        {
        "label": "Plutôt sciences humaines",
        "color": "#e67a7a",
        "effect": -1
        },
        {
        "label": "Sciences humaines",
        "color": "#af4c4c",
        "effect": -2
        },
        {
        "label": "Ne sait pas / Refuse",
        "color": "#a9a9a9",
        "effect": null
        }]
    },
    {
    "id": 12,
    "question": "Quelle situation décrit le mieux la vôtre ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Étudiant sans emploi",
        "color": "#4c96af",
        "effect": "Student"
        },
        {
        "label": "Étudiant avec emploi",
        "color": "#6d4cb0",
        "effect": "StudentWorker"
        },
        {
        "label": "Travailleur du secteur privé",
        "color": "#afaf4c",
        "effect": "Private"
        },
        {
        "label": "Travailleur du secteur public",
        "color": "#4caf50",
        "effect": "Public"
        },
        {
        "label": "Ni emploi, ni études, ni formation",
        "color": "#af4c4c",
        "effect": "NEET"
        },
        {
        "label": "Refuse de répondre",
        "color": "#999999",
        "effect": null
        }]
    },
    {
    "id": 13,
    "question": "Quel est votre niveau d'études le plus élevé ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "École primaire ou moins",
        "color": "#af4c4c",
        "effect": "Primary"
        },
        {
        "label": "Collège ou lycée",
        "color": "#4c96af",
        "effect": "Middle"
        },
        {
        "label": "Formation professionnelle",
        "color": "#4caf50",
        "effect": "Trade"
        },
        {
        "label": "Licence",
        "color": "#d1d16d",
        "effect": "Bachelor"
        },
        {
        "label": "Master",
        "color": "#afaf4c",
        "effect": "Master"
        },
        {
        "label": "Doctorat",
        "color": "#5e5e1b",
        "effect": "Doctor"
        },
        {
        "label": "Refuse de répondre",
        "color": "#999999",
        "effect": null
        }]
    },
    {
    "id": 14,
    "question": "Dans quel type d'environnement habitez-vous ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Grande ville",
        "color": "#6d4cb0",
        "effect": "City"
        },
        {
        "label": "Petite ville",
        "color": "#4c96af",
        "effect": "Town"
        },
        {
        "label": "Village",
        "color": "#d1d16d",
        "effect": "Village"
        },
        {
        "label": "Zone isolée",
        "color": "#4caf50",
        "effect": "Isolated"
        },
        {
        "label": "Refuse de répondre",
        "color": "#999999",
        "effect": null
        }]
    },
    {
    "id": 15,
    "question": "Quel est votre niveau d'activité physique ?",
    "questionType": "smallSelection",
    "answers":[
        {
        "label": "Je fais du sport régulièrement",
        "color": "#4caf50",
        "effect": "Regular"
        },
        {
        "label": "Je suis actif sans pratique sportive organisée",
        "color": "#4c96af",
        "effect": "Occasional"
        },
        {
        "label": "Je sors surtout par nécessité",
        "color": "#d1d16d",
        "effect": "Rare"
        },
        {
        "label": "Refuse de répondre",
        "color": "#999999",
        "effect": null
        }]
    },
]
