const vetusManual = 'https://vetus.com/wp-content/uploads/345102.01_r08_2024-10_M_Line_EN.pdf';
const scaniaManual = 'https://www.scania.com/content/dam/www/market/us/pleasure-craft/DI13-XPI-OM-Scania-Marine-Engine.pdf';
const craftsmanManual = 'https://craftsmanmarine.com/media/Propulsion/Engines/CM216/CM216_CM327_manual_web_EN.pdf';
const yanmarDriveManual = 'https://www.yanmar.com/marine/wp-content/uploads/2020/03/0ASDM-M00041-Dec.2025-0_SD-OPM_20251128.pdf';

export const brandDocumentation = {
  bukh: {
    name: 'BUKH',
    note: 'Record the full model suffix and cooling configuration. BUKH groups the DV24 ME and the keel-cooled DV24 RME under different manuals.',
    links: [['BUKH operator manual library', 'https://bukh.dk/betjeningsvejledning/']],
  },
  'caterpillar-marine': {
    name: 'Caterpillar Marine',
    note: 'Have the engine serial number on hand. Select the Operation and Maintenance Manual for your engine. Cat offers digital documentation through SIS2GO and paper manuals through its publications site.',
    links: [['Cat parts, service and operator manuals', 'https://www.cat.com/en_US/support/maintenance/service-manuals.html']],
  },
  'craftsman-marine': {
    name: 'Craftsman Marine',
    note: 'The linked operation manual covers the CM2.16 and CM3.27. Check the model before using a diagram or ordering a service kit. Illustrations can differ between the two models.',
    links: [['CM2.16 and CM3.27 operation manual (PDF)', craftsmanManual]],
  },
  'cummins-marine': {
    name: 'Cummins Marine',
    note: 'Use the Engine Serial Number (ESN) from the dataplate to look up the operation and maintenance manual and parts catalogue. QuickServe may require registration.',
    links: [['Cummins QuickServe Online', 'https://quickserve.cummins.com/']],
  },
  'deutz-marine': {
    name: 'DEUTZ',
    note: 'Use the DEUTZ serial number to register for engine documentation. Ask the maker of the marine package for the separate documents covering the fitted cooling, exhaust and drive.',
    links: [['DEUTZ service documentation portal', 'https://serviceportal.deutz.com/my-engines']],
  },
  'doosan-marine': {
    name: 'Doosan and HD Hyundai',
    note: 'Keep the complete marine model, serial number and nameplate photo together. Compare the model with the manufacturer’s marine propulsion range, then request the operator manual for your specific build.',
    links: [['HD Hyundai marine propulsion model finder', 'https://www.hd-hyundaiengine.com/en/engine/marine']],
  },
  hurth: {
    name: 'Hurth',
    note: 'Record the designation on the gearbox plate. Some installation drawings identify both designations, such as Perkins’ M65 drawing for ZF 25A / HSW 250A. Confirm any proposed equivalent against the exact plate and drawing.',
    links: [
      ['Perkins marine installation drawings with Hurth gearbox references', 'https://www.perkins.com/en_GB/products/sectors/marine/user-guides-manuals.html'],
      ['ZF Marine support downloads', 'https://www.zf.com/products/en/marine/news_and_media/news_and_media_3.html'],
    ],
  },
  'hyundai-seasall': {
    name: 'Hyundai SeasAll',
    note: 'Match the complete model, including the drive suffix. The D-series manual covers named D150 and D170 variants. Use separate documentation for the fitted ZF transmission or MerCruiser sterndrive.',
    links: [
      ['Hyundai SeasAll D150 and D170 installation and operation manual (PDF)', 'https://www.hyundai-seasall.cl/descarga/INSTALLATIONOPERATION%20D-SERIES%201402250737039.pdf'],
      ['Hyundai SeasAll model documents hosted by its Chilean distributor', 'https://www.hyundai-seasall.cl/descarga.php'],
    ],
  },
  'isuzu-marine': {
    name: 'Isuzu Marine',
    note: 'Identify the Isuzu base engine and the company that assembled the marine package. Ask Isuzu Australia or the package supplier for the operator manual for that installation, including the fitted cooling and drive equipment.',
    links: [['Isuzu Australia marine engine information and support', 'https://www.isuzu.com.au/our-range/power-solutions/marine-engines/']],
  },
  'iveco-fpt-marine': {
    name: 'Iveco and FPT Marine',
    note: 'Record the full technical identification code and engine serial number. The N67 family includes different ratings and cooling arrangements. Use the manufacturer’s identification key before requesting the operator manual for your build.',
    links: [
      ['FPT Marine technical identification and ratings (PDF)', 'https://www.fptindustrial.com/-/media/FPT/Brochures/Engines/MARINE/COMMERCIAL/Marine_Pocket_Commercial_EN_06_2022_web.pdf?rev=9d02900cab0545b19213b3d23366bd71#page=6'],
      ['FPT N67 marine commercial information', 'https://www.fptindustrial.com/en/engines/Marine/Commercial/N67'],
    ],
  },
  'john-deere-marine': {
    name: 'John Deere Marine',
    note: 'Search by the complete engine model or publication number. On a marine engine, keep the full model suffix when asking a dealer to match an operator manual to your serial number.',
    links: [['John Deere Technical Information Store', 'https://rmi.techpubs.deere.com/']],
  },
  'kubota-marine': {
    name: 'Kubota base engines',
    note: 'Use Kubota’s model and serial identification for the base engine. For a Beta or Nanni installation, use the mariniser’s manual for marine cooling, exhaust and service parts.',
    links: [['Kubota base-engine serial number and identification guide', 'https://www.kubotaengine.com/engines/serial-number-information/']],
  },
  'lombardini-kohler': {
    name: 'Lombardini Marine',
    note: 'Check the exact LDW or KDI designation. Lombardini publishes separate manuals for FOCS and KDI engines. For an LDW702 SD, the product downloads also list separate saildrive documentation.',
    links: [
      ['Lombardini LDW FOCS operation and maintenance manual (PDF)', 'https://lombardinimarine.com/wp-content/uploads/products/downloads/manuali/Focs_Manual_EN.pdf'],
      ['Lombardini KDI 19/25 marine operation manual (PDF)', 'https://lombardinimarine.com/wp-content/uploads/products/downloads/manuali/UM_KDI_19_25_M_MP_EN.pdf'],
      ['LDW702 SD package and drive downloads', 'https://lombardinimarine.com/en/product/ldw702-sd/'],
    ],
  },
  'lugger-northern-lights': {
    name: 'Lugger and Northern Lights',
    note: 'Search the full model designation and suffix. The library lists the L1066H as a different document from other L1066 variants. Select propulsion or generator documentation to match the equipment.',
    links: [['Northern Lights and Lugger technical library', 'https://www.northern-lights.com/technical-info/']],
  },
  'man-marine': {
    name: 'MAN Marine',
    note: 'If the operator manual or maintenance plan is missing, give the MAN service network the engine number shown on the type plate or in the maintenance record.',
    links: [['MAN service and maintenance documentation guidance', 'https://www.man.eu/engines/en/services/man-service-and-maintenance-plans-94784.html']],
  },
  'marine-gensets': {
    name: 'Marine diesel generators',
    note: 'Use the generator-set model and serial number. Match the published frequency and output rating to the nameplate, and check the set manual for the electrical and marine installation details.',
    links: [
      ['Northern Lights generator manuals and drawings', 'https://www.northern-lights.com/technical-info/'],
      ['WhisperPower marine generator downloads', 'https://www.whisperpower.com/downloads/'],
    ],
  },
  mercruiser: {
    name: 'Mercury MerCruiser',
    note: 'Search Mercury’s South Pacific owner manual lookup by the engine serial number. Record the sterndrive or transmission identification separately when requesting drive documentation.',
    links: [['Mercury South Pacific owner manual lookup', 'https://www.mercurymarine.com/sp/en/parts-and-service/service-and-support/owners-manual']],
  },
  'mtu-detroit': {
    name: 'mtu and Detroit Diesel',
    note: 'Check the exact series and application in the documentation. mtu publishes fluid specifications for defined engine groups and supplies further operating instructions on request. Use the engine’s serial number when contacting support.',
    links: [['mtu technical documentation and support', 'https://www.mtu-solutions.com/nea/en/technical-information/technical-documentation.html']],
  },
  nanni: {
    name: 'Nanni',
    note: 'Match the full model in Nanni’s documentation catalogue, then select the user manual in your language. Check the gearbox or saildrive separately.',
    links: [['Nanni model documentation and manuals', 'https://nannienergy.com/service/documentation/']],
  },
  'perkins-sabre': {
    name: 'Perkins Sabre',
    note: 'Match the complete marine model and gearbox. Perkins lists the M92 and M92B separately and publishes different installation drawings for alternative gears.',
    links: [
      ['Perkins marine handbooks and installation drawings', 'https://www.perkins.com/en_GB/products/sectors/marine/user-guides-manuals.html'],
      ['Perkins serial number guidance and manual index', 'https://www.perkins.com/en_GB/aftermarket/operation-maintenance-manuals.html'],
    ],
  },
  'scania-marine': {
    name: 'Scania Marine',
    note: 'Record the complete type code, serial number, and the kW and rpm printed on the plate. The linked DI13 XPI manual shows what these fields mean. Match the actual installation before using it.',
    links: [
      ['DI13 XPI marine operator manual (PDF)', scaniaManual],
      ['DI13 XPI engine data plate, page 17 (PDF)', scaniaManual + '#page=17'],
    ],
  },
  'sole-diesel': {
    name: 'Solé Diesel',
    note: 'The MINI-17, MINI-29, MINI-33, MINI-44 and MINI-55 are listed in the linked operator manual. For other or discontinued models, use Downloads on their model page.',
    links: [
      ['Solé MINI operator manual (PDF)', 'https://soleadvance.com/datos_publicos/Manuales/U_CTMT1755_EN.pdf'],
      ['Solé guidance on finding your manual', 'https://soleadvance.com/en/faqs'],
    ],
  },
  'steyr-motors': {
    name: 'STEYR Motors',
    note: 'Match the engine model and manual edition. Use the Marine SE manual for covered SE engines. If you have an MO engine, ask STEYR support for the edition that matches the serial number.',
    links: [
      ['STEYR Marine SE operator manual (PDF)', 'https://downloads.steyr-motors.com/?steyr_dl=5216'],
      ['STEYR official download centre', 'https://downloads.steyr-motors.com/'],
    ],
  },
  'twin-disc': {
    name: 'Twin Disc',
    note: 'Record the MG or MGX designation, serial number and reduction ratio. The general marine transmission manual is a starting point. Confirm the exact transmission’s specifications with Twin Disc.',
    links: [['Twin Disc marine transmission owner’s manual (PDF)', 'https://twindisc.com/wp-content/uploads/2019/01/1016313_RevM_1223_compressed_CD.pdf']],
  },
  vetus: {
    name: 'VETUS',
    note: 'Check the exact model on the plate. The M-Line manual lists M2, M3 and M4 variants, including separate SOLAS designations. Use the full identifier when looking up parts.',
    links: [
      ['VETUS M-Line operation manual (PDF)', vetusManual],
      ['VETUS documentation library', 'https://vetus.com/service-support/manuals/'],
    ],
  },
  'yanmar-saildrive': {
    name: 'Yanmar and Volvo Penta saildrive',
    note: 'Use the separate plate on the saildrive to select the drive manual. The SD25 listing includes package drawings for 1GM10, 2YM15, 3YM20 and 3YM30AE engines. Search Volvo Penta by the drive identification.',
    links: [
      ['Yanmar SD Series operation manual (PDF)', yanmarDriveManual],
      ['Yanmar SD25 package drawings and downloads', 'https://www.yanmar.com/marine/product/drives/sd25/'],
      ['Volvo Penta public manuals and support lookup', 'https://www.volvopenta.com/support/'],
    ],
  },
  'zf-marine': {
    name: 'ZF Marine',
    note: 'Record the complete gearbox designation and ratio. The ZF selection guide shows how parallel-offset, coaxial, down-angle and V-drive variants differ. Use the handbook for the exact gear for maintenance.',
    links: [
      ['ZF Marine transmission selection guide (PDF)', 'https://www.zf.com/products/media/industrial/marine/brochures_1/Product_Selection_Guide.pdf'],
      ['ZF Marine downloads', 'https://www.zf.com/products/en/marine/news_and_media/news_and_media_3.html'],
    ],
  },
};

export const brandPowerCharts = {
  'caterpillar-marine': {
    title: 'Cat C9.3 ACERT propulsion ratings',
    description: 'Match the published duty letter to the fitted engine. The B, C and D versions have different rated speeds and brake power.',
    source: ['Cat C9.3 marine propulsion performance sheet (PDF)', 'https://emc.cat.com/n/api/pubdirect?media_string_id=LEHM0192-00_1.pdf#page=2'],
    step: 100,
    models: [
      { model: 'B rating', power: 280, rpm: 1800 },
      { model: 'C rating', power: 310, rpm: 2100 },
      { model: 'D rating', power: 355, rpm: 2300 },
    ],
  },
  'iveco-fpt-marine': {
    title: 'FPT N67 280 commercial ratings',
    description: 'These are three duty ratings for the N67 280. Use the full model name and duty letter when comparing published output.',
    source: ['FPT Marine Commercial catalogue, N67 280 (PDF)', 'https://www.fptindustrial.com/-/media/FPT/Brochures/Engines/MARINE/COMMERCIAL/Marine_Commercial_EN_2026.pdf?rev=f4d197a5bd1e4861b68b6ac8ac47f734#page=17'],
    step: 50,
    models: [
      { model: 'B rating', power: 191, rpm: 2800 },
      { model: 'C rating', power: 169, rpm: 2800 },
      { model: 'D rating', power: 132, rpm: 2500 },
    ],
  },
  'john-deere-marine': {
    title: 'John Deere 6068SFM85 propulsion duty ratings',
    description: 'Check the M rating when comparing installations. John Deere describes M1 as suitable for uninterrupted full-power operation, while M5 describes a typical half-hour at full power in each eight-hour period.',
    source: ['John Deere 6068SFM85 specification and duty table (PDF)', 'https://www.deere.com/assets/pdfs/common/industries/engines-and-drivetrain/specsheets/6068sfm85_a.pdf'],
    step: 100,
    models: [
      { model: 'M1', power: 186, rpm: 2400 },
      { model: 'M2', power: 209, rpm: 2500 },
      { model: 'M3', power: 239, rpm: 2600 },
      { model: 'M4', power: 265, rpm: 2700 },
      { model: 'M5', power: 298, rpm: 2800 },
    ],
  },
  'man-marine': {
    title: 'MAN V12 outputs in the ZF POD 4600 package',
    description: 'These MAN V12 options share the same rated speed. Use the exact engine and drive model on the vessel before comparing a package or requesting parts.',
    source: ['MAN marine drive system and engine combinations', 'https://www.man.eu/engines/en/products/marine/drive-systems/overview/overview.html'],
    step: 400,
    models: [
      { model: 'V12-1400', power: 1029, rpm: 2300 },
      { model: 'V12-1550', power: 1140, rpm: 2300 },
      { model: 'V12-1650', power: 1213, rpm: 2300 },
    ],
  },
  'mtu-detroit': {
    title: 'mtu Series 2000 M96L yacht propulsion ratings',
    description: 'These 10-, 12- and 16-cylinder M96L engines share a rated speed and the 1DS duty designation for fast vessels with low load factors. The numbers apply to the mtu M96L family.',
    source: ['Rolls-Royce mtu Series 2000 M96L and M96X specification sheet (PDF)', 'https://www.mtu-solutions.com/content/dam/mtu/products/yacht/main-propulsion/mtu-series-2000/3238251_MTU_Marine_spec_10V12V16V2000M96LX_1DS.pdf/_jcr_content/renditions/original./3238251_MTU_Marine_spec_10V12V16V2000M96LX_1DS.pdf'],
    step: 500,
    models: [
      { model: '10V M96L', power: 1193, rpm: 2450 },
      { model: '12V M96L', power: 1432, rpm: 2450 },
      { model: '16V M96L', power: 1939, rpm: 2450 },
    ],
  },
  bukh: {
    title: 'BUKH DV RME commercial propulsion ratings',
    description: 'These are the published figures for two RME variants. Read the full suffix before comparing a yacht’s DV engine with an RME lifeboat package.',
    source: ['BUKH product range, commercial applications (PDF)', 'https://bukh.dk/upload_dir/docs/BUKH-Brochure/BUKH_PowerRange_2025_A4_low.pdf#page=12'],
    step: 10,
    models: [
      { model: 'DV24 RME', power: 17.6, rpm: 3600 },
      { model: 'DV36 RME', power: 26.5, rpm: 3600 },
    ],
  },
  'craftsman-marine': {
    title: 'Craftsman Marine flywheel output',
    description: 'Both models are listed at 3,600 rpm. The CM2.16 is a two-cylinder engine. The CM3.27 has three cylinders. The manual reports maximum output at the flywheel.',
    source: ['Craftsman operation manual, technical data (PDF)', craftsmanManual + '#page=36'],
    step: 5,
    models: [
      { model: 'CM2.16', power: 11.8, rpm: 3600 },
      { model: 'CM3.27', power: 20, rpm: 3600 },
    ],
  },
  'cummins-marine': {
    title: 'Cummins QSB6.7 recreational ratings',
    description: 'Selected High Output ratings are shown by the advertised metric horsepower label. The 380 and 425 versions share a rated speed. Use the engine serial and published duty rating for the actual installation.',
    source: ['Cummins QSB6.7 recreational specification sheet (PDF)', 'https://mart.cummins.com/imagelibrary/data/assetfiles/0032324.pdf#page=2'],
    step: 100,
    models: [
      { model: '250 mhp', power: 184, rpm: 2600 },
      { model: '380 mhp', power: 279, rpm: 3000 },
      { model: '425 mhp', power: 312, rpm: 3000 },
      { model: '480 mhp', power: 353, rpm: 3300 },
    ],
  },
  nanni: {
    title: 'Nanni N3 and N4.38 output',
    description: 'Nanni rates both N3 models shown at 3,600 rpm (M5). The N4.38 figure is for 3,000 rpm (M4). Check the duty rating and installed gear before comparing packages.',
    source: ['Nanni propulsion brochure, model table (PDF)', 'https://nannienergy.com/wp-content/uploads/2024/10/Nanni_Brochure_10_2024_ENG.pdf#page=33'],
    step: 10,
    models: [
      { model: 'N3.21', power: 14.6, rpm: 3600 },
      { model: 'N3.30', power: 21.3, rpm: 3600 },
      { model: 'N4.38', power: 27.6, rpm: 3000 },
    ],
  },
  'sole-diesel': {
    title: 'Solé MINI intermittent output',
    description: 'These are the current catalogue figures for the named models. The model number is an identifier. Check the plate and edition for an older engine before matching parts or comparing a repower.',
    source: ['Solé Advance marine engine catalogue', 'https://soleadvance.com/en/engines'],
    step: 10,
    models: [
      { model: 'MINI-17', power: 11.8, rpm: 3600 },
      { model: 'MINI-29', power: 20, rpm: 3600 },
      { model: 'MINI-33', power: 23.1, rpm: 3000 },
      { model: 'MINI-44', power: 30.9, rpm: 3000 },
    ],
  },
  'steyr-motors': {
    title: 'STEYR SE six-cylinder rated output',
    description: 'The SE236E40 and SE236S36 both show 170 kW, but their rated speeds are 4,000 and 3,600 rpm respectively. Check the full suffix and the duty rating for the actual engine before comparing drive packages.',
    source: ['STEYR marine engine model specifications', 'https://www.steyr-motors.com/products-services/marine-engines/'],
    step: 50,
    models: [
      { model: 'SE126E32', power: 88, rpm: 3200 },
      { model: 'SE236E40', power: 170, rpm: 4000 },
      { model: 'SE236S36', power: 170, rpm: 3600 },
    ],
  },
  vetus: {
    title: 'VETUS M-Line flywheel output',
    description: 'These are the manufacturer’s flywheel figures under ISO 8665. VETUS lists propeller-shaft figures separately in the same specification table.',
    source: ['VETUS M-Line manual, technical data (PDF)', vetusManual + '#page=119'],
    step: 10,
    models: [
      { model: 'M2.18', power: 11.8, rpm: 3600 },
      { model: 'M3.29', power: 20, rpm: 3600 },
      { model: 'M4.45', power: 30.9, rpm: 3000 },
    ],
  },
  yanmar: {
    title: 'Yanmar YM rated output',
    description: 'The 3YM30AE is rated at 3,200 rpm. The two smaller models are rated at 3,600 rpm. Use the exact model when comparing a gearbox or propeller package.',
    source: ['Yanmar YM series specifications', 'https://www.yanmar.com/marine/products/engines/ym-series/'],
    step: 5,
    models: [
      { model: '2YM15', power: 10, rpm: 3600 },
      { model: '3YM20', power: 15.3, rpm: 3600 },
      { model: '3YM30AE', power: 21.3, rpm: 3200 },
    ],
  },
};
