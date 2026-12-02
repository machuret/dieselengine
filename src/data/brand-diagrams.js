export const brandDiagrams = {
  'deutz-marine': {
    title: 'Find the manuals for a marinised DEUTZ',
    description: 'Start with the DEUTZ engine serial number. The vessel’s builder or mariniser can help identify cooling and exhaust hardware fitted to the installation.',
    root: ['DEUTZ engine serial number', 'Register or look up the engine in the DEUTZ portal.'],
    branches: [
      ['DEUTZ engine', 'Use the engine’s serial-specific documents for base-engine service.'],
      ['Marine installation', 'Use the mariniser’s or builder’s documents for fitted cooling and exhaust hardware.'],
    ],
    source: ['DEUTZ service portal', 'https://serviceportal.deutz.com/my-engines'],
  },
  'doosan-marine': {
    title: 'Read the L136TI ratings sheet',
    description: 'An example of what to look up with a complete model suffix. Use the installed engine’s plate to confirm its rated output.',
    root: ['L136TI', '8.1-litre, inline six'],
    branches: [
      ['Duty', 'Heavy duty'],
      ['Rated output', '169 kW at 2,200 rpm'],
      ['Emissions designation', 'IMO Tier II'],
    ],
    source: ['HD Hyundai L136TI specification and brochure', 'https://www.hd-hyundaiengine.com/en/engine/marine-detail/107'],
  },
  'hurth': {
    title: 'Find the Hurth installation drawing',
    description: 'Perkins published different drawings for these engine and Hurth gearbox combinations. Match the model on both plates before using a drawing to compare fit.',
    root: ['Hurth gearbox model', 'Pair the gearbox code with the engine model.'],
    branches: [
      ['HSW 250A', 'M85T drawing 7172'],
      ['Hurth 450A', 'M92 drawing 7158 or M115T drawing 7160'],
    ],
    source: ['Perkins marine installation drawing index', 'https://www.perkins.com/en_GB/products/sectors/marine/user-guides-manuals.html'],
  },
  'hyundai-seasall': {
    title: 'Identify the Hyundai SeasAll D170 drive',
    description: 'The D-series installation manual groups three D170 packages by drive type. Match the suffix before looking up installation details.',
    root: ['Hyundai SeasAll D170', 'Read the full model designation.'],
    branches: [
      ['D170S', 'Sterndrive'],
      ['D170P', 'Inboard shaft drive'],
      ['D170J', 'Waterjet'],
    ],
    source: ['Hyundai SeasAll D170/D150 installation and operation manual (PDF)', 'https://www.hyundai-seasall.cl/descarga/INSTALLATIONOPERATION%20D-SERIES%201402250737039.pdf'],
  },
  'isuzu-marine': {
    title: 'Identify the job of an Isuzu marine engine',
    description: 'Isuzu Australia supplies its engines for three marine applications. Ask for the documentation for the delivered package and identify the mariniser if it was supplied by a partner.',
    root: ['Isuzu marine engine package', 'Start with what the engine drives aboard.'],
    branches: [
      ['Propulsion', 'Drives the vessel.'],
      ['Power generation', 'Drives an electrical generator.'],
      ['Auxiliary duty', 'Drives other onboard equipment.'],
    ],
    source: ['Isuzu Australia marine engine applications', 'https://www.isuzu.com.au/our-range/power-solutions/marine-engines/'],
  },
  'kubota-marine': {
    title: 'Find the Kubota block serial',
    description: 'Kubota’s identification guide groups its stamped serial locations by engine series. For a marinised engine, keep the mariniser’s full model number alongside the Kubota ID.',
    root: ['Kubota base engine', 'Identify the engine series before looking for the serial.'],
    branches: [
      ['Super Mini family', 'Look beside the injection pump mounting point.'],
      ['Other engine families', 'Use the series-specific illustration. The emissions label is a separate marking.'],
    ],
    source: ['Kubota serial number locations by engine series', 'https://www.kubotaengine.com/engines/serial-number-information/'],
  },
  'lombardini-kohler': {
    title: 'Match LDW702 SD documents to the component',
    description: 'Lombardini publishes separate engine documents and a saildrive drawing for this package. Open the file that covers the component you need.',
    root: ['LDW702 SD package', 'Match the exact installed package before choosing a document.'],
    branches: [
      ['FOCS engine', 'Open the engine use and maintenance manual.'],
      ['Saildrive', 'Use the separate saildrive CAD file to identify the drive layout.'],
      ['Installation', 'Use the package drawing for fit and reference dimensions.'],
    ],
    source: ['Lombardini LDW702 SD product and downloads', 'https://lombardinimarine.com/en/product/ldw702-sd/'],
  },
  'lugger-northern-lights': {
    title: 'Match a 1066 suffix to its manual',
    description: 'Northern Lights lists separate Lugger and genset operator manuals. The shared 1066 digits can lead you to different documents.',
    root: ['1066 on the model plate', 'Read the first letter and the full suffix.'],
    branches: [
      ['L1066A or L1066T', 'Lugger propulsion manual OL2-2'],
      ['L1066H', 'Lugger propulsion manual OL2-4'],
      ['M1066H', 'Northern Lights genset manual OM2-4'],
    ],
    source: ['Northern Lights and Lugger technical document index', 'https://www.northern-lights.com/technical-info/'],
  },
  'marine-gensets': {
    title: 'Match frequency to the genset rating',
    description: 'Both are single-phase ratings for the Northern Lights M773LW3GN. Read frequency, voltage and phase from the installed set before comparing output.',
    root: ['Northern Lights M773LW3GN', 'Published electrical output depends on frequency.'],
    branches: [
      ['50 Hz', '7 kW at 1,500 rpm'],
      ['60 Hz', '9 kW at 1,800 rpm'],
    ],
    source: ['Northern Lights M773LW3GN technical specifications', 'https://www.northern-lights.com/generators/marine-generators/m773lw3gn/?freq=50#sec-specs'],
  },
  'mercruiser': {
    title: 'Locate the three serials on a MerCruiser sterndrive',
    description: 'Mercury’s 4.5L and 6.2L MPI manual shows separate serial locations for the engine, Bravo drive and transom assembly. Use the drawings for the exact package fitted to your boat.',
    root: ['MerCruiser with Bravo drive', 'Record the serial for each of the three assemblies.'],
    branches: [
      ['Engine', 'Look up the engine serial for engine service and parts.'],
      ['Sterndrive', 'Find the Bravo drive serial on the port-side ground plate.'],
      ['Transom assembly', 'Find its own serial on the transom assembly decal.'],
    ],
    source: ['Mercury 4.5L/6.2L MPI operation manual, Bravo identification (PDF)', 'https://servicelit.mercurymarine.com/mnetdata/SERVICE/CRUISER/OWNER/16/8M0113921.PDF#page=12'],
  },
  'perkins-sabre': {
    title: 'One Perkins M92B, three installation drawings',
    description: 'Each example pairs an M92B with a different gearbox. Use the drawing for your fitted gearbox when checking dimensions for a replacement.',
    root: ['Perkins M92B', 'Check the gearbox plate for the installed model.'],
    branches: [
      ['ZF 45A', 'Installation drawing 7352'],
      ['PRM 500D', 'Installation drawing 7353'],
      ['BW72CR', 'Installation drawing 7354'],
    ],
    source: ['Perkins M92B installation drawing index', 'https://www.perkins.com/en_GB/products/sectors/marine/user-guides-manuals.html'],
  },
  'twin-disc': {
    title: 'Read a Twin Disc transmission plate',
    description: 'The owner’s manual uses the identification plate to match parts and service information to the particular transmission.',
    root: ['Twin Disc gearbox identification plate', 'Copy the values from the unit on the boat.'],
    branches: [
      ['Model, serial and BOM number', 'Send all three when asking for parts or service.'],
      ['Ratio', 'Keep the ratio with your gearbox record.'],
      ['Oil capacity and minimum oil pressure', 'Use the figures for this transmission and the conditions in its manual.'],
    ],
    source: ['Twin Disc Marine Transmission Owner’s Manual 1016313, identification plate (PDF)', 'https://twindisc.com/wp-content/uploads/2019/01/1016313_RevM_1223_compressed_CD.pdf#page=7'],
  },
};
