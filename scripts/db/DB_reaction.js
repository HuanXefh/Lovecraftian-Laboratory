const db = {


    /* <------------------------------ CHUNK SPLITTER ------------------------------> */


    fluid: [],


    item: [],


    material: [],


    denaturingTarget: [

        /* <------------------------------ item0chem (inorganic) ------------------------------> */

        /* potassium */

        "loveclab-item0chem-potassium-carbonate", "loveclab-item0chem-potassium-bicarbonate",
        "loveclab-item0chem-potassium-hydroxide", "loveclab-item0chem-potassium-carbonate",

        /* sodium */

        "loveclab-item0chem-sodium-carbonate", "loveclab-item0chem-sodium-bicarbonate",
        "loveclab-item0chem-sodium-hydroxide", "loveclab-item0chem-sodium-carbonate",

    ],


    solvationTarget: {


        water: [

            /* <------------------------------ item0ore ------------------------------> */

            "loveclab-item0ore-salt", "loveclab-liq0ore-brine",
            "loveclab-item0ore-sea-salt", "loveclab-liq0int-purified-brine",

            /* <------------------------------ item0chem (elementary) ------------------------------> */

            /* calcium */

            "loveclab-item0chem-lime", "loveclab-liq0int0sol-slaked-lime",

            /* <------------------------------ item0chem (inorganic) ------------------------------> */

            /* calcium */

            "loveclab-item0chem-calcium-carbide", "loveclab-liq0int0sol-slaked-lime",

            /* <------------------------------ item0int0dust ------------------------------> */

            /* sodium */

            "loveclab-item0int0dust-salt", "loveclab-liq0int-purified-brine",

            /* <------------------------------ item0int0chunks ------------------------------> */

            /* sodium */

            "loveclab-item0int0chunks-salt", "loveclab-liq0ore-brine",

        ],


    },


    /* <------------------------------ CHUNK SPLITTER ------------------------------> */


};


exports.db = db;
