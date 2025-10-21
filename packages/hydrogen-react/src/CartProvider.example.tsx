import { useTranslations } from "next-intl";
import {CartProvider, useCart} from '@shopify/hydrogen-react';
import type {CartLineInput} from '@shopify/hydrogen-react/storefront-api-types';

export function App() {
  <CartProvider
    onLineAdd={() => {
      console.log('a line is being added');
    }}
    onLineAddComplete={() => {
      console.log('a line has been added');
    }}
  >
    <CartComponent />
  </CartProvider>;
}

function CartComponent() {
const t = useTranslations("cart-provider-example");

  const {linesAdd, status} = useCart();

  const merchandise: CartLineInput = {merchandiseId: '{id-here}'};

  return (
    <div>{t('status.display-message', { "status": status })}
      <button onClick={() => linesAdd([merchandise])}>{t('buttons.add-line')}</button>
    </div>
  );
}
