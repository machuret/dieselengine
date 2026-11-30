const brandNames = {
  'beta-marine': "Beta Marine",
  bukh: "BUKH",
  'caterpillar-marine': "Caterpillar Marine",
  'craftsman-marine': "Craftsman Marine",
  'cummins-marine': "Cummins Marine",
  'deutz-marine': "DEUTZ Marine",
  'doosan-marine': "Doosan Marine",
  hurth: "Hurth Gearboxes",
  'hyundai-seasall': "Hyundai SeasAll",
  'isuzu-marine': "Isuzu Marine",
  'iveco-fpt-marine': "Iveco / FPT Marine",
  'john-deere-marine': "John Deere Marine",
  'kubota-marine': "Kubota Marine Base Engines",
  'lombardini-kohler': "Lombardini / Kohler Marine",
  'lugger-northern-lights': "Lugger & Northern Lights",
  'man-marine': "MAN Marine",
  'marine-gensets': "Marine Generator Sets",
  mercruiser: "MerCruiser & Mercury Diesel",
  'mtu-detroit': "MTU & Detroit Diesel",
  nanni: "Nanni Diesel",
  'perkins-sabre': "Perkins & Sabre Marine",
  'scania-marine': "Scania Marine",
  'sole-diesel': "Solé Diesel",
  'steyr-motors': "Steyr Motors",
  'twin-disc': "Twin Disc Gearboxes",
  vetus: "Vetus",
  'volvo-penta': "Volvo Penta",
  'yanmar-saildrive': "Yanmar & Volvo Saildrives",
  yanmar: "Yanmar",
  'zf-marine': "ZF Marine Gearboxes",
};

export function brandSlug(url = '') {
  return url.replace(/\/$/, '').split('/').pop();
}

export function brandNameFor(url) {
  return brandNames[brandSlug(url)] ?? null;
}
