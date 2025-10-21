import { useTranslations } from "next-intl";
import {
  CartLineQuantityAdjustButton,
  CartLineProvider,
  CartProvider,
} from '@shopify/hydrogen-react';
import type {CartLine} from '@shopify/hydrogen-react/storefront-api-types';

export function Example({line}: {line: CartLine}) {
const t = useTranslations("cart-line-quantity-example");

  return (
    <CartProvider>
      <CartLineProvider line={line}>
        <CartLineQuantityAdjustButton adjust="increase">{t('buttons.increase-quantity')}</CartLineQuantityAdjustButton>
        <CartLineQuantityAdjustButton adjust="decrease">{t('buttons.decrease-quantity')}</CartLineQuantityAdjustButton>
        <CartLineQuantityAdjustButton adjust="remove">{t('buttons.remove-item')}</CartLineQuantityAdjustButton>
      </CartLineProvider>
    </CartProvider>
  );
}
