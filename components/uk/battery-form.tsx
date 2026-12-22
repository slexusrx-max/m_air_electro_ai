"use client";
import { useState } from "react";
import { calculateBattery } from "@/lib/electrical-calculations";
const format = (value: number) => new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 1 }).format(value);
export function UkBatteryForm() {
  const [values, setValues] = useState({ watts: "100", hours: "6", voltage: "12.8", efficiency: "90", usable: "80" });
  const [result,setResult] = useState<ReturnType<typeof calculateBattery> | null>(null);
  const [error,setError] = useState("");
  const update = (key:keyof typeof values, value:string) => { setValues(v=>({...v,[key]:value})); setResult(null); setError(""); };
  function calculate(event: React.FormEvent<HTMLFormElement>) {event.preventDefault(); const { watts,hours,voltage,efficiency,usable }=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,Number(v)]));
    if(![watts,hours,voltage,efficiency,usable].every(n=>Number.isFinite(n)&&n>0)||watts>20000||hours>168||voltage>100||efficiency>100||usable>=100) {setError("Перевірте введені значення. Частка ємності має бути меншою за 100%.");return;}
    try {setResult(calculateBattery({loadPowerWatts:watts,backupHours:hours,systemVoltage:voltage,inverterEfficiencyPercent:efficiency,maxDepthOfDischargePercent:usable}));setError("");} catch {setError("Не вдалося розрахувати. Перевірте значення.");}
  }
  return <form onSubmit={calculate}><div className="uk-form"><label>Середня потужність приладів (Вт)<input type="number" value={values.watts} min="1" max="20000" required onChange={e=>update("watts",e.target.value)}/></label><label>Потрібний час роботи (год)<input type="number" value={values.hours} min="0.1" max="168" step="0.1" required onChange={e=>update("hours",e.target.value)}/></label><label>Номінальна напруга батареї (В)<select value={values.voltage} onChange={e=>update("voltage",e.target.value)}>{[12,12.8,24,25.6,48,51.2].map(n=><option key={n}>{n}</option>)}</select></label><label>ККД інвертора (%)<input type="number" value={values.efficiency} min="1" max="100" required onChange={e=>update("efficiency",e.target.value)}/></label><label>Допустима частка використання батареї (%)<input type="number" value={values.usable} min="1" max="99" required onChange={e=>update("usable",e.target.value)}/></label></div><button className="button-primary" type="submit">Розрахувати ємність</button>{error&&<p role="alert">{error}</p>}<div aria-live="polite">{result&&<div className="uk-result"><p>Енергія для приладів: {format(result.requiredLoadEnergyWh)} Вт·год</p><p>Орієнтовна мінімальна номінальна ємність: <strong>{format(result.minimumNominalWh)} Вт·год</strong> ({format(result.minimumNominalAh)} А·год за вибраної напруги).</p><p>Це попередня оцінка, не гарантія автономності. Врахуйте пускові струми, обмеження BMS, температуру та резерв місткості.</p></div>}</div></form>;
}
