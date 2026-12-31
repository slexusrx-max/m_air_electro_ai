import Link from "@/components/localized-link";
import { JsonLd } from "./structured-data";

export function HomeFaq({ ro }: { ro: boolean }) {
  const questions = ro ? [
    ["Care este diferența dintre W și Wh?",
      "Wații (W) arată puterea pe care o consumă un aparat la un moment dat. Wații-oră (Wh) arată energia consumată într-un interval de timp."],
    ["Câtă energie consumă un aparat de 100 W în patru ore?",
      "La o putere constantă, 100 W × 4 ore = 400 Wh. Când alegi bateria, ia în calcul și pierderile de conversie și rezerva dorită."],
    ["Cum compar două stații portabile?",
      "Verifică puterea continuă, vârful de pornire și energia utilă. Estimează autonomia ambelor stații pentru aceleași aparate, în aceleași condiții."],
    ["Unde verific prețul și livrarea?",
      "Urmează linkul către furnizor din pagina produsului. Furnizorul confirmă prețul, stocul, livrarea și garanția. Linkurile marcate ca afiliate pot genera comisioane."],
  ] : [
    ["What is the difference between W and Wh?",
      "Watts (W) measure the power an appliance draws at a given moment. Watt-hours (Wh) measure the energy it uses over time."],
    ["How much energy does a 100 W appliance use in four hours?",
      "At a constant load, 100 W × 4 hours = 400 Wh. Allow for conversion losses and the reserve you want when choosing a battery."],
    ["How do I compare two portable power stations?",
      "Check continuous output, surge capacity and usable energy. Estimate runtime for both stations using the same appliances under the same conditions."],
    ["Where can I check prices and delivery?",
      "Follow the supplier link on the product page. The supplier confirms pricing, stock, delivery and warranty terms. Marked affiliate links may earn us a commission."],
  ];

  return <section className="content-panel" aria-labelledby="home-faq">
    <h2 id="home-faq">{ro ? "Întrebări frecvente" : "Frequently asked questions"}</h2>
    {questions.map(([question, answer]) => (
      <details key={question}><summary>{question}</summary><p>{answer}</p></details>
    ))}
    <Link className="text-link" href="/faq">{ro ? "Toate întrebările" : "All questions"} →</Link>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: ro ? "ro" : "en",
      mainEntity: questions.map(([name, text]) => ({
        "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
      })),
    }} />
  </section>;
}
