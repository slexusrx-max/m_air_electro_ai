import Link from "next/link";
import { LocalProduct, UkShell, ukMetadata } from "@/components/uk/uk-shell";
export const metadata = ukMetadata("/uk/marketplace/water", "Як обрати фільтр для питної води в Україні", "Порівняйте проточні фільтри, зворотний осмос та змінні картриджі. Приклади моделей Ecosoft і критерії вибору перед покупкою.");
export default function Page(){return <UkShell current="/uk/marketplace/water"><section className="uk-hero"><p className="eyebrow">Питна вода · Україна</p><h1>Фільтр для води: обрати систему та не помилитися з картриджами</h1><p>Вибір залежить від якості вихідної води та задачі. Порівняйте тип фільтра, потребу в електроенергії й майбутні витратні матеріали.</p><div className="uk-actions"><Link className="button-primary" href="#models">Порівняти моделі</Link></div></section>
<div className="uk-grid"><article className="content-panel uk-card"><h3>Проточний фільтр під мийку</h3><p>Зіставте перелік забруднювачів, для яких модель випробувана, пропускну здатність і точні коди картриджів.</p></article><article className="content-panel uk-card"><h3>Зворотний осмос</h3><p>Перевірте вхідний тиск, пропускну здатність, відведення води, мембрану і потребу в електроживленні.</p></article><article className="content-panel uk-card"><h3>Змінні картриджі</h3><p>Спочатку встановіть модель і код деталі. Схожий зовні картридж не обовʼязково сумісний.</p></article></div>
<section className="content-panel"><h2>Безпека води</h2><p>Фільтр не робить будь-яку воду автоматично безпечною. Якщо якість води невідома або є офіційне попередження щодо її безпечності, дотримуйтеся місцевих рекомендацій з питної води. Аналіз води та документація точної моделі допомагають обрати систему; смак і показник TDS не доводять безпечність.</p></section>
<h2 id="models">Приклади з українського магазину виробника</h2><p>Перевірені сторінки моделей 22.12.2026. Не стверджуємо, що будь-яка модель підходить для вашої води.</p><div className="uk-grid">
  <LocalProduct title="Ecosoft Standard · FMV3ECOSTD" description="Триступеневий проточний фільтр під мийку." href="https://ecosoft.ua/ua/troynoy-filtr-ecosoft-standard/">
    <p>Для заміни трьох картриджів оберіть <a href="https://ecosoft.ua/ua/komplekt-kartridzhey-ecosoft-dlya-troynogo-filtra/" rel="noopener noreferrer">комплект CMV3ECO</a>.</p>
  </LocalProduct>
  <LocalProduct title="Ecosoft Standard · MO650MECOSTD" description="Система зворотного осмосу з мінералізатором. Звірте код моделі та перевірте, чи потрібно замінити мембрану." href="https://ecosoft.ua/ua/product/1222/">
    <ul>
      <li><a href="https://ecosoft.ua/ua/kartridzhi-dlya-filtra-obratnogo-osmosa-6-months-ecosoft-standard-z-mineralizatorom/" rel="noopener noreferrer">CPV5POSTMIN</a> — п’ять картриджів без мембрани.</li>
      <li><a href="https://ecosoft.ua/ua/6-kartridzhey-ecosoft-dlya-filtra-obratnogo-osmosa-standard-s-mineral/" rel="noopener noreferrer">CPV6POSTMIN50GPD</a> — комплект із мембраною 50 GPD.</li>
    </ul>
  </LocalProduct>
</div><div className="uk-actions"><a href="https://ecosoft.ua/ua/raskhodnye-materialy-drink/" className="button-outline" rel="noopener noreferrer">Змінні картриджі у виробника ↗</a><a href="/en/marketplace/water" className="button-outline">Європейський каталог (EN)</a></div><p>Наявність, доставка, гарантія та ціна визначаються продавцем для конкретного замовлення.</p></UkShell>}
