const labels: Record<string, string> = {
  Technology: "Tehnologie", Installation: "Instalare", "Feed SKU": "Cod furnizor",
  "Variant ID": "Identificator variantă",
  "Heating power": "Putere de încălzire",
  "Ingress protection": "Protecție la pătrundere",
  "Total panel power": "Putere totală panouri",
  "Panel count": "Număr de panouri",
  "Voc per panel": "Tensiune în gol per panou",
  "Isc per panel": "Curent de scurtcircuit per panou",
  "PV power limit": "Limită de putere PV",
  "Maximum PV voltage": "Tensiune PV maximă",
  "Controller model": "Model regulator",
  "Peak output": "Putere de vârf",
  "Shunt rating": "Curent nominal șunt",
  "Working voltage": "Tensiune de lucru",
  "Signal cable": "Cablu de semnal",
  "B+ cable": "Cablu B+",
  "Nominal voltage": "Tensiune nominală",
  "Voltage class": "Clasă de tensiune",
  "Battery voltage class": "Clasă tensiune baterie",
  "DC input class": "Clasă intrare DC",
  Capacity: "Capacitate",
  "Stored energy (V × Ah)": "Energie stocată (V × Ah)",
  "Stored energy": "Energie stocată",
  "Continuous discharge": "Descărcare continuă",
  "Maximum discharge": "Curent maxim de descărcare",
  Chemistry: "Chimie",
  "Rated power (STC)": "Putere nominală (STC)",
  "Rated panel power": "Putere nominală a panoului",
  "Manufacturer-rated power": "Putere declarată de producător",
  "Manufacturer-rated AC output": "Putere AC declarată de producător",
  "Connector description": "Descriere conector",
  "Open-circuit voltage (STC)": "Tensiune în gol (STC)",
  "Operating voltage (STC)": "Tensiune de lucru (STC)",
  "Short-circuit current (STC)": "Curent de scurtcircuit (STC)",
  Weight: "Masă",
  Format: "Format",
  "Continuous output": "Putere continuă",
  "Rated AC output": "Ieșire AC nominală",
  "Nominal production": "Producție nominală",
  "Purified water to drain": "Raport apă purificată/evacuată",
  Waveform: "Formă de undă",
  "Charge current class": "Clasă curent încărcare",
  "Solar control": "Reglare solară",
  Sources: "Surse",
  voltage: "Clasă tensiune (V)",
  capacityAh: "Capacitate (Ah)",
  chemistry: "Chimie",
  power: "Putere (W)",
  waveform: "Formă de undă",
  controllerType: "Tip regulator",
  format: "Format",
};
export const specificationLabel = (key: string, ro: boolean) => {
  if (key.includes(" / ")) return key.split(" / ")[ro ? 0 : 1];
  return ro ? labels[key] ?? key : key;
};

export function specificationValue(value: string, ro: boolean) {
 if (value.endsWith(" / Under-sink, indoor") || value.endsWith(" / Required")) return value.split(" / ")[ro ? 0 : 1];
 const values: Record<string,string> = { "200 A continuous": "200 A continuu", "Pure sine": "Sinus pur", "Countertop": "Pe blat", "Under-sink": "Sub chiuvetă", "Check manual": "Verifică manualul" };
 return ro ? values[value] ?? value : value;
}
