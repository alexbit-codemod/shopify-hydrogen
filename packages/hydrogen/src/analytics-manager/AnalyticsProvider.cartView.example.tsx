import { useTranslations } from "next-intl";
import {Analytics} from '@shopify/hydrogen';

export default function CartView() {
const t = useTranslations("analytics-cart-view-example");

  return (
    <div className="cart">
      <h1>{t('headings.cart')}</h1>
      <Analytics.CartView />
    </div>
  );
}
