import { useTranslations } from "next-intl";
import {CartCost} from '@shopify/hydrogen-react';

export default function CartTotals() {
const t = useTranslations("cart-cost-example");

  return (
    <>
      <div>{t('labels.subtotal')}<CartCost amountType="subtotal" />
      </div>
      <div>{t('labels.tax')}<CartCost amountType="tax" />
      </div>
      <div>{t('labels.total')}<CartCost />
      </div>
    </>
  );
}
