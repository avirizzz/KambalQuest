/** Things a seeker can ask for and a volunteer can donate. `worn` items also take a gender and size. */
export const catalog = [
  { name: "Blanket", worn: false },
  { name: "Jacket", worn: true },
  { name: "Sweater", worn: true },
  { name: "Socks", worn: true },
  { name: "Cap and gloves", worn: true },
  { name: "Shawl", worn: false },
  { name: "Warm food", worn: false },
  { name: "Medicine", worn: false },
  { name: "Tent or tarp", worn: false },
] as const;

export const genders = ["Any", "Men", "Women", "Kids"] as const;
export const sizes = ["Free", "S", "M", "L", "XL"] as const;

export const itemNames: string[] = catalog.map((i) => i.name);
export const isWorn = (name: string) => catalog.find((i) => i.name === name)?.worn ?? false;
