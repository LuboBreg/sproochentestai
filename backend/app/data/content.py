"""
Application content data - pictures, conversations, and phrases
"""

PICTURES = [
    {
        "title": "Stau op Autobunn",
        "subtitle": "Traffic jam on highway",
        "description": "Am Bild gesinn ech eng Stau mat villen Autoen op enger Autobunn. Villäicht, ass et de Beruffstrafic. D'Foto gouf bause geholl. D'Autobunn huet dräi Bunnen. Ganz riets steet e wäiss Camion. D'Autoen hunn hir Scheinwerfer (headlights) un. Am Hannergrond gesinn ech blo Schëlter (road signs): zwee an der Mëtt, eent op riets. Am Virdergrond an der Mëtt gesinn ech eng nei greng Auto. Ech mengen, et ass Peugeot. D'Wieder ass gro an den Himmel ass bedeckt. Villäicht, ass et Wanter oder Hierscht."
    },
    {
        "title": "Grouss Famill",
        "subtitle": "Large family dining",
        "description": "Am Bild gesinn ech eng ganz grouss Famill. D'Foto gouf banne geholl. D'Famill ësst zu Mëtteg. Do ass vill Uebst um Dësch. Op dem Bild sinn zwee Kanner. De Mann lénks huet e roude Pullover un. Ech mengen, de Mann lénks ass de Bopi well hien al ass. An der Mëtt gesinn ech eng jonk Fra. Si huet kuerz blond Hoer. D'Fra ass ongeféier 40 Joer al. D'Fra huet eng schwaarz Jackett un. De Jong riets ësst eng Mëtsch. D'Meedchen op riets huet laang, blond Hoer. Hatt ass ganz jonk. De Mann op der rietser Säit huet e wäiss Hiem un. Hien drénkt en Orangëjus. Am Hannergrond gesinn ech eng ganz schéin Terasse. Ech mengen, et ass Summer, well d'Beem ganz gréng sinn."
    },
    {
        "title": "Famill an der Kichen",
        "subtitle": "Happy family in kitchen",
        "description": "Am Bild gesinn ech eng Famill an der Kichen. D'Foto gouf banne geholl. Ech gesinn zwee Kanner, ee Meedchen an ee Jong an hir Elteren. De Jong huet ongeféier fënnef Joer. Hien huet en hellbloen T-Shirt un. Ech mengen, hien ass hongreg. Hien ësst villäicht e Jugurt oder Müsli. Niewent dem Jong sëtzt e Meedchen. Op dem Dësch ass eng Planz an e Brout. De Mann huet e karéiert Hiem un. D'Fra huet e wäissen T-Shirt un. Jidderee laacht / huet e Laachen am Gesiicht. D'Kichen ass schéin an hell. An der Mëtt ass en grouss Dësch aus Holz."
    },
    {
        "title": "Schueberfouer",
        "subtitle": "Luxembourg fair with Jean de Gaufre",
        "description": "Am Bild gesinn ech vill Leit op engem Fouer. Villäicht, ass et e Schueberfouer - déi gréisst Kiermes zu Lëtzebuerg. D'Foto gouf bausse geholl. Am Virdergrond gesinn ech verschidden Attraktiounen, Gefréissstänn an vill Leit déi spadzéieren. Am Virdergrond op der lénkser Säit gesinn ech e Gefréissständ. Et héicht 'Jean de Gaufre'. D'Leit kënnen do Eisenkuchen kafen. Ech gesinn 2 Verkeeferinen. Si sinn ganz jonk an schlank. Si hunn wäiss Kap un. An der Mëtt gesinn ech eng Koppel - eng Mann an e Fra. Mann ass jonk an schlank. Hien huet ongeféier 40 Joer. Hien huet gro Levis T-Shirt an donkelgro Box un. D'Fra ass och jonk an schlank. Si huet ongeféier 40 Joer. Si huet wäiss Blus un. D'Wieder ass ganz schéin a sonneg. Ech mengen, et ass Summer."
    }
]

CONVERSATIONS = {
    "beruff": {
        "id": "beruff",
        "title": "💼 BERUFF - Work & Career",
        "sample": "Ech si Informatikerin vu Beruff. Ech schaffen bei enger internationaler Firma zu Lëtzebuerg schonn zanter 2 Joer. Fréier, hunn ech an der Ukrain geschafft.",
        "questions": [
            "Wat schafft Dir? Wat sidd dir vu Beruff?",
            "Wou schafft dir? Sidd dir selbstänneg?",
            "Wéi laang schafft Dir schonn do?",
            "Wéini schafft Dir? Wéi laang?",
            "Wéi kommt dir op d'Aarbecht?",
            "Wat maacht Dir de ganzen Dag?",
            "Hutt Dir Är Aarbecht gär?"
        ]
    },
    "famill": {
        "id": "famill",
        "title": "👨‍👩‍👧‍👦 FAMILL - Family",
        "sample": "Meng Famill ass net grouss. Ech si bestuet zanter 14 Joer. Mir hunn zwee Kanner, zwee Meedecher. Si hunn 12 an 10 Joer.",
        "questions": [
            "Hutt Dir eng Famill? Wéi grouss?",
            "Sidd Dir bestuet? Hutt dir Kanner?",
            "Wéi dacks gesitt Dir Är Elteren?",
            "Hutt Dir Geschwëster?",
            "Wat maacht Dir zesummen?",
            "Wou wunnt de Rescht vun ärer Famill?"
        ]
    },
    "transport": {
        "id": "transport",
        "title": "🚌 TRANSPORT - Transportation",
        "sample": "All Dag fueren ech mam Bus an dann mam Tram op d'Arbecht fort. Ech fuere gär mam ëffentleschen Transport well ech d'Bicher liesen kann.",
        "questions": [
            "Wat fir en Transport benotzt Dir?",
            "Fuert Dir oft mam Bus / mam Auto?",
            "Fuert Dir op d'Aarbecht mam Auto?",
            "Wéi fuert Dir an d'Vakanz?",
            "Flitt Dir oft mam Fliger?",
            "Wéi ass de Verkéier zu Lëtzebuerg?"
        ]
    },
    "vakanz": {
        "id": "vakanz",
        "title": "✈️ VAKANZ - Vacation",
        "sample": "Ech reese ganz gär. Normalerweis, ginn ech e puer Mol d'Joer an d'Vakanz. Wann ech Vakanz hunn, fléien ech mat menger Famill op d'Mier, an Spuenien.",
        "questions": [
            "Wou gitt Dir gär an d'Vakanz?",
            "Mat wiem gitt Dir an d'Vakanz?",
            "Wéi oft maacht dir Vakanz?",
            "Wéi vill Deeg Congé hutt dir?",
            "Wéini maacht dir normalerweis Vakanz?"
        ]
    },
    "iessen": {
        "id": "iessen",
        "title": "🍽️ IESSEN - Food",
        "sample": "Et ass ganz wichteg gesond z'iessen. Ech iesse gär verschidden Zorte Uebst, Geméis, Kéis an Dessert. Ech iesse 3 Mol den Dag.",
        "questions": [
            "Wat esst Dir wann krank ass?",
            "Wat iesst dir muer de Moien?",
            "Wat fir Lëtzebuerger Spezialitéiten hutt Dir probéiert?",
            "Wat fir Spezialitéite kommen aus Ärem Land?"
        ]
    },
    "sport": {
        "id": "sport",
        "title": "⚽ SPORT - Sports",
        "sample": "Ech maachen ganz gär Sport. Ech wanderen gär, schwammen gär an fueren Velo och gär. Normalerweis, ginn ech schwammen eent Moll d'Woch.",
        "questions": [
            "Maacht Dir vill Sport? Wéi een?",
            "Wéini hutt Dir Zäit dofir?",
            "Mat wiem maacht Dir dat?",
            "Wat ass drun interessant?",
            "Kennt Dir lëtzebuergesch Sportler?"
        ]
    }
}

PHRASES = {
    "picture_starters": {
        "category": "🖼️ Picture Description Starters",
        "phrases": [
            {"luxembourgish": "Am Bild gesinn ech...", "english": "In the picture I see..."},
            {"luxembourgish": "D'Foto gouf bausse/banne geholl", "english": "The photo was taken outside/inside"},
            {"luxembourgish": "Am Virdergrond gesinn ech...", "english": "In the foreground I see..."},
            {"luxembourgish": "Am Hannergrond gesinn ech...", "english": "In the background I see..."},
            {"luxembourgish": "Op der lénkser/rietser Säit", "english": "On the left/right side"},
            {"luxembourgish": "Villäicht ass et...", "english": "Perhaps it is..."},
            {"luxembourgish": "Ech mengen...", "english": "I think..."}
        ]
    },
    "people": {
        "category": "👥 Describing People",
        "phrases": [
            {"luxembourgish": "Hien/Si ass jonk/al", "english": "He/She is young/old"},
            {"luxembourgish": "Hien/Si huet... Joer", "english": "He/She is... years old"},
            {"luxembourgish": "Hien/Si huet... un", "english": "He/She is wearing..."},
            {"luxembourgish": "D'Leit spadzéieren/sëtzen", "english": "The people are walking/sitting"},
            {"luxembourgish": "Hien/Si huet... Hoer", "english": "He/She has... hair"},
            {"luxembourgish": "D'Fra/De Mann...", "english": "The woman/man..."}
        ]
    },
    "weather": {
        "category": "🌤️ Weather & Time",
        "phrases": [
            {"luxembourgish": "D'Wieder ass schéin/bedeckt", "english": "The weather is nice/cloudy"},
            {"luxembourgish": "Et ass Summer/Wanter", "english": "It's summer/winter"},
            {"luxembourgish": "Et ass sonneg/wollekeg", "english": "It's sunny/cloudy"},
            {"luxembourgish": "D'Sonn schéngt", "english": "The sun is shining"},
            {"luxembourgish": "Et ass Owend", "english": "It's evening"},
            {"luxembourgish": "Et ass donkel/hell", "english": "It's dark/bright"}
        ]
    },
    "conversation": {
        "category": "💬 Conversation Starters",
        "phrases": [
            {"luxembourgish": "Ech...", "english": "I..."},
            {"luxembourgish": "Normalerweis...", "english": "Usually..."},
            {"luxembourgish": "Meeschtens...", "english": "Most of the time..."},
            {"luxembourgish": "Heiansdo...", "english": "Sometimes..."},
            {"luxembourgish": "Ech fannen...", "english": "I find/think..."},
            {"luxembourgish": "Mir gefält...", "english": "I like..."},
            {"luxembourgish": "Et ass wichteg...", "english": "It's important..."}
        ]
    }
}
