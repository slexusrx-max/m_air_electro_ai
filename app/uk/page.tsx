import Link from "next/link";
import { UkShell, ukMetadata } from "@/components/uk/uk-shell";
export const metadata = ukMetadata("/uk", "Резервне живлення, сонячні панелі та фільтри води в Україні", "Розрахуйте потрібну ємність батареї, порівняйте типи сонячних панелей і підберіть фільтр для води. Україномовні поради та посилання на виробників.");
export default function Page() {return <UkShell current="/uk">
  <section className="uk-hero"><p className="eyebrow">M Air Electro AI · Україна</p><h1>Світло вимкнули? Підберіть резервне живлення для своєї оселі</h1><p>Розрахуйте, скільки енергії потребують ваші прилади. Порівняйте сонячні панелі, батареї та системи очищення води, а потім перевірте пропозиції продавців.</p><div className="uk-actions"><Link className="button-primary" href="/uk/calculators/battery">Розрахувати автономність</Link><Link className="button-outline" href="/uk/marketplace/solar">Обрати сонячну панель</Link></div></section>
  <h2>Що потрібно саме вам?</h2><div className="uk-grid">
    <article className="content-panel uk-card"><h3>Резервне живлення</h3><p>Роутер, ноутбук, освітлення або холодильник: оцініть споживання та потрібну ємність до покупки.</p><Link className="button-primary" href="/uk/calculators/battery">Розрахувати батарею</Link></article>
    <article className="content-panel uk-card"><h3>Сонячні панелі</h3><p>Порівняйте портативні та стаціонарні рішення. Перевірте розміри, паспортні параметри й сумісність.</p><Link className="button-primary" href="/uk/marketplace/solar">Порівняти та обрати</Link></article>
    <article className="content-panel uk-card"><h3>Питна вода</h3><p>Зʼясуйте, який тип фільтра відповідає вашій воді, чи є змінні картриджі та чи потрібна електрика.</p><Link className="button-primary" href="/uk/marketplace/water">Підібрати фільтр</Link></article>
  </div><section className="content-panel"><h2>Перед покупкою</h2><p>Звіряйте точну модель, умови доставки до вашого населеного пункту, гарантію та доступність витратних матеріалів. Для підключення до електромережі потрібен кваліфікований спеціаліст. Європейські пропозиції не означають автоматичну доставку в Україну.</p></section>
</UkShell>}
