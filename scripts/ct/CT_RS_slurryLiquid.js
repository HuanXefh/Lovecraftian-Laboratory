/*
  ================================================================================
  Section: Definition
  ================================================================================
*/


    const RS_slurryLiquid = require("lovec/temp/rs/RS_slurryLiquid");


/*
  ================================================================================
  Section: Application
  ================================================================================
*/


    /* <------------------------------ liq0int0slur ------------------------------> */


    /* silica */


    const liq0int0slur_silicaSand = extendBase(
        RS_slurryLiquid, "liq0int0slur-silica-sand",
        RS_slurryLiquid.build({
            intmdParent: "loveclab-item0chem-silica-sand",
        }),
    );


    const liq0int0slur_quartzSand = extendBase(
        RS_slurryLiquid, "liq0int0slur-quartz-sand",
        RS_slurryLiquid.build({
            intmdParent: "loveclab-item0chem-quartz-sand",
        }),
    );
