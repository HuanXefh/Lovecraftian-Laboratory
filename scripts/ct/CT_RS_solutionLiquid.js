/*
  ================================================================================
  Section: Definition
  ================================================================================
*/


    const RS_solutionLiquid = require("lovec/temp/rs/RS_solutionLiquid");


/*
  ================================================================================
  Section: Application
  ================================================================================
*/


    /* <------------------------------ liq0int0sol (water) ------------------------------> */


    /* calcium */


    const liq0int0sol_slakedLime = extendBase(
        RS_solutionLiquid, "liq0int0sol-slaked-lime",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-slaked-lime",
        }),
    );


    /* nitrogen */


    const liq0int0sol_niter = extendBase(
        RS_solutionLiquid, "liq0int0sol-niter",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0ore-niter",
            skipRecipeAssign: true,
        }),
    );


    /* potassium */


    const liq0int0sol_potassiumCarbonate = extendBase(
        RS_solutionLiquid, "liq0int0sol-potassium-carbonate",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-potassium-carbonate",
        }),
    );


    const liq0int0sol_potassiumBicarbonate = extendBase(
        RS_solutionLiquid, "liq0int0sol-potassium-bicarbonate",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-potassium-bicarbonate",
        }),
    );


    const liq0int0sol_potassiumChloride = extendBase(
        RS_solutionLiquid, "liq0int0sol-potassium-chloride",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-potassium-chloride",
        }),
    );


    const liq0int0sol_potassiumHydroxide = extendBase(
        RS_solutionLiquid, "liq0int0sol-potassium-hydroxide",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-potassium-hydroxide",
        }),
    );


    const liq0int0sol_potassiumNitrate = extendBase(
        RS_solutionLiquid, "liq0int0sol-potassium-nitrate",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-potassium-nitrate",
        }),
    );


    const liq0int0sol_potassiumNitrite = extendBase(
        RS_solutionLiquid, "liq0int0sol-potassium-nitrite",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-potassium-nitrite",
        }),
    );


    /* sodium */


    const liq0int0sol_sodiumCarbonate = extendBase(
        RS_solutionLiquid, "liq0int0sol-sodium-carbonate",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-sodium-carbonate",
        }),
    );


    const liq0int0sol_sodiumBicarbonate = extendBase(
        RS_solutionLiquid, "liq0int0sol-sodium-bicarbonate",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-sodium-bicarbonate",
        }),
    );


    const liq0int0sol_sodiumChloride = extendBase(
        RS_solutionLiquid, "liq0int0sol-sodium-chloride",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-sodium-chloride",
        }),
    );


    const liq0int0sol_lye = extendBase(
        RS_solutionLiquid, "liq0int0sol-lye",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-sodium-hydroxide",
        }),
    );


    const liq0int0sol_sodiumNitrate = extendBase(
        RS_solutionLiquid, "liq0int0sol-sodium-nitrate",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-sodium-nitrate",
        }),
    );


    const liq0int0sol_sodiumNitrite = extendBase(
        RS_solutionLiquid, "liq0int0sol-sodium-nitrite",
        RS_solutionLiquid.build({
            intmdParent: "loveclab-item0chem-sodium-nitrite",
        }),
    );
