/*
  ================================================================================
  Section: Definition
  ================================================================================
*/


    const RS_suspensionLiquid = require("lovec/temp/rs/RS_suspensionLiquid");


/*
  ================================================================================
  Section: Application
  ================================================================================
*/


    /* <------------------------------ liq0int0susp (water) ------------------------------> */


    /* sodium */


    const liq0int0susp_sodiumChloride = extendBase(
        RS_suspensionLiquid, "liq0int0susp-sodium-chloride",
        RS_suspensionLiquid.build({
            intmdParent: "loveclab-item0chem-sodium-chloride",
        }),
    );
