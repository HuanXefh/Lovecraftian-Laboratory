const db = {


    /* <------------------------------ CHUNK SPLITTER ------------------------------> */


    group: {


        aqueous: [

            /* <------------------------------ liq0bio ------------------------------> */

            "loveclab-liq0bio-latex",

            /* <------------------------------ liq0ore ------------------------------> */

            "loveclab-liq0ore-water",
            "loveclab-liq0ore-muddy-water",

            /* <------------------------------ liq0was ------------------------------> */

            "loveclab-liq0was-waste-water",

        ],


        air: [

            /* <------------------------------ gas0misc ------------------------------> */

            "loveclab-gas0misc-air",

            /* <------------------------------ gas0int ------------------------------> */

            "loveclab-gas0int-air-clean",
            "loveclab-gas0int-air-dry",
            "loveclab-gas0int-air-super-clean",

        ],


    },


    /* <------------------------------ CHUNK SPLITTER ------------------------------> */


};


exports.db = db;
