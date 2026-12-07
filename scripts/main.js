/*
  ================================================================================
  Section: Definition
  ================================================================================
*/


    if(!checkVersion("loveclab", [
        "lovec", "101.5.26120701",
    ])) throw new Error("Failed loading LovecLab due to version mismatch");




    require("loveclab/ct/CT_RS_baseItem");
    require("loveclab/ct/CT_RS_oreItem");
    require("loveclab/ct/CT_RS_wasteItem");
    require("loveclab/ct/CT_RS_intermediateItem");
    require("loveclab/ct/CT_RS_crudeItem");
    require("loveclab/ct/CT_RS_chunksItem");
    require("loveclab/ct/CT_RS_dustItem");
    require("loveclab/ct/CT_RS_p1DustItem");
    require("loveclab/ct/CT_RS_blendItem");
    require("loveclab/ct/CT_RS_clinkerItem");
    require("loveclab/ct/CT_RS_concentrateItem");


    require("loveclab/ct/CT_RS_baseFluid");
    require("loveclab/ct/CT_RS_wasteFluid");
    require("loveclab/ct/CT_RS_intermediateFluid");
    require("loveclab/ct/CT_RS_solutionLiquid");
    require("loveclab/ct/CT_RS_suspensionLiquid");
    require("loveclab/ct/CT_RS_dilutedSlurryLiquid");
    require("loveclab/ct/CT_RS_slurryLiquid");
    require("loveclab/ct/CT_RS_crudeGas");


    require("loveclab/ct/CT_RS_abstractFluid");


    require("loveclab/ct/CT_ENV_materialFloor");
    require("loveclab/ct/CT_ENV_liquidMaterialFloor");
    require("loveclab/ct/CT_ENV_vent");
    require("loveclab/ct/CT_ENV_geyser");
    require("loveclab/ct/CT_ENV_wall");
    require("loveclab/ct/CT_ENV_heap");
    require("loveclab/ct/CT_ENV_grassHeap");
    require("loveclab/ct/CT_ENV_deposit");
    require("loveclab/ct/CT_ENV_ore");
    require("loveclab/ct/CT_ENV_wallOre");
    require("loveclab/ct/CT_ENV_depthOre");
    require("loveclab/ct/CT_ENV_depthLiquid");
    require("loveclab/ct/CT_ENV_grass");
    require("loveclab/ct/CT_ENV_bush");
    require("loveclab/ct/CT_ENV_tree");
    require("loveclab/ct/CT_ENV_fungi");


    require("loveclab/ct/CT_BLK_core");


    require("loveclab/ct/CT_MAP_dialogFlowTrigger");


    require("loveclab/ct/CT_UNIT_lootUnit");
    require("loveclab/ct/CT_UNIT_baseUnit");


    require("loveclab/ct/CT_STA_baseStatus");
    require("loveclab/ct/CT_STA_fadeStatus");
    require("loveclab/ct/CT_STA_liquidStatus");
    require("loveclab/ct/CT_STA_burstStatus");
    require("loveclab/ct/CT_STA_deathStatus");


    require("loveclab/ct/CT_WEA_ambientWeather");
    require("loveclab/ct/CT_WEA_decoWeather");


    require("loveclab/ct/CT_PLA_basePlanet");


    require("loveclab/ct/CT_BLK_materialBlock");
    require("loveclab/ct/CT_BLK_partsBlock");
    require("loveclab/ct/CT_BLK_rawOreBlock");


/*
  ================================================================================
  Section: Application
  ================================================================================
*/




    MDL_util.localizeModMeta("loveclab");




    MDL_event.onLoad(() => {


        // Set up shown contents on Lovec planets, no need for blocks and unit types I guess
        Vars.content.items().each(item => MDL_content.getMod(item) === "loveclab", item => {
            item.shownPlanets.addAll(GLB_varGen.lovecPlas);
            item.databaseTabs.addAll(GLB_varGen.lovecPlas);
        });
        Vars.content.liquids().each(liq => MDL_content.getMod(liq) === "loveclab", liq => {
            liq.shownPlanets.addAll(GLB_varGen.lovecPlas);
            liq.databaseTabs.addAll(GLB_varGen.lovecPlas);
        });


    });
