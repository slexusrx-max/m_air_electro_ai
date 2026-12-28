import { RegionalCart } from "@/components/cart/regional-cart";
import { UkShell } from "@/components/uk/uk-shell";
import { labels } from "@/lib/cart/labels";
import { buildMetadata } from "@/lib/metadata";

export const metadata = {
  ...buildMetadata({ locale: "uk", path: "/uk/cart", title: labels.uk.title, description: labels.uk.intro }),
  robots: { index: false, follow: false },
};

export default function Page() {
  return <UkShell current="/uk/cart"><RegionalCart locale="uk" /></UkShell>;
}
