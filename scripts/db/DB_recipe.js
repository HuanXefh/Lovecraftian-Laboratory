const db = {


    /* <------------------------------ CHUNK SPLITTER ------------------------------> */


    gen: {


        group: [

            /* <------------------------------ item ------------------------------> */

            /* consumable */

            "graphite electrode", ["loveclab-item0cons-graphite-electrode", {}],
            "graphite electrode", ["loveclab-item0cons-natural-graphite-electrode", {}],

            "graphite electrode (electrolysis)", ["loveclab-item0cons-graphite-electrode", {}],
            "graphite electrode (electrolysis)", ["loveclab-item0cons-natural-graphite-electrode", {pScl: 5.0}],

            "generic cathode", ["loveclab-item0cons-graphite-electrode", {}],
            "generic cathode", ["loveclab-item0cons-natural-graphite-electrode", {pScl: 5.0}],
            "generic cathode", ["loveclab-item0cons-brine-proof-steel-electrode", {pScl: 2.0}],
            "generic cathode", ["loveclab-item0cons-platinum-electrode", {pScl: 0.2}],

            "generic anode", ["loveclab-item0cons-graphite-electrode", {}],
            "generic anode", ["loveclab-item0cons-natural-graphite-electrode", {}],
            "generic anode", ["loveclab-item0cons-platinum-electrode", {pScl: 0.2}],
            "generic anode", ["loveclab-item0cons-copper-electrode", {pScl: 1.25}],
            "generic anode", ["loveclab-item0cons-lead-electrode", {pScl: 1.25}],
            "generic anode", ["loveclab-item0cons-iron-electrode", {pScl: 2.5}],

        ],


    },


    /* <------------------------------ CHUNK SPLITTER ------------------------------> */


    genData: {},


    /* <------------------------------ CHUNK SPLITTER ------------------------------> */


};


new CLS_recipeRawDataProcessor("loveclab", db["genData"]);


exports.db = db;
