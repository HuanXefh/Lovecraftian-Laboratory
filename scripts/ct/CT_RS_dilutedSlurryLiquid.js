/*
  ================================================================================
  Section: Definition
  ================================================================================
*/


    const RS_dilutedSlurryLiquid = require("lovec/temp/rs/RS_dilutedSlurryLiquid");


/*
  ================================================================================
  Section: Application
  ================================================================================
*/


    /* <------------------------------ liq0int0slur0dil ------------------------------> */


    /* calcium */


    const liq0int0slur0dil_whiteMud = extendBase(
        RS_dilutedSlurryLiquid, "liq0int0slur0dil-white-mud",
        RS_dilutedSlurryLiquid.build({
            intmdParent: "loveclab-item0chem-calcium-carbonate",
            extraIntmdParents: [
                "loveclab-item0chem-sodium-hydroxide",
            ],
        }),
    );


    /* silica */


    const liq0int0slur0dil_silicaSand = extendBase(
        RS_dilutedSlurryLiquid, "liq0int0slur0dil-silica-sand",
        RS_dilutedSlurryLiquid.build({
            intmdParent: "loveclab-item0chem-silica-sand",
        }),
    );


    const liq0int0slur0dil_quartzSand = extendBase(
        RS_dilutedSlurryLiquid, "liq0int0slur0dil-quartz-sand",
        RS_dilutedSlurryLiquid.build({
            intmdParent: "loveclab-item0chem-quartz-sand",
        }),
    );
