const vetusManual = 'https://vetus.com/wp-content/uploads/345102.01_r08_2024-10_M_Line_EN.pdf';
const scaniaManual = 'https://www.scania.com/content/dam/www/market/us/pleasure-craft/DI13-XPI-OM-Scania-Marine-Engine.pdf';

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
  'cummins-marine': {
    name: 'Cummins Marine',
    note: 'Use the Engine Serial Number (ESN) from the dataplate to look up the operation and maintenance manual and parts catalogue. QuickServe may require registration.',
    links: [['Cummins QuickServe Online', 'https://quickserve.cummins.com/']],
  },
  'john-deere-marine': {
    name: 'John Deere Marine',
    note: 'Search by the complete engine model or publication number. On a marine engine, keep the full model suffix when asking a dealer to match an operator manual to your serial number.',
    links: [['John Deere Technical Information Store', 'https://rmi.techpubs.deere.com/']],
  },
  'man-marine': {
    name: 'MAN Marine',
    note: 'If the operator manual or maintenance plan is missing, give the MAN service network the engine number shown on the type plate or in the maintenance record.',
    links: [['MAN service and maintenance documentation guidance', 'https://www.man.eu/engines/en/services/man-service-and-maintenance-plans-94784.html']],
  },
  nanni: {
    name: 'Nanni',
    note: 'Match the full model in Nanni’s documentation catalogue, then select the user manual in your language. Check the gearbox or saildrive separately.',
    links: [['Nanni model documentation and manuals', 'https://nannienergy.com/service/documentation/']],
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
  vetus: {
    name: 'VETUS',
    note: 'Check the exact model on the plate. The M-Line manual lists M2, M3 and M4 variants, including separate SOLAS designations. Use the full identifier when looking up parts.',
    links: [
      ['VETUS M-Line operation manual (PDF)', vetusManual],
      ['VETUS documentation library', 'https://vetus.com/service-support/manuals/'],
    ],
  },
};

export const brandPowerCharts = {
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
