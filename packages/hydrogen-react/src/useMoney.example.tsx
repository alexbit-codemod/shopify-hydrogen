import { useTranslations } from "next-intl";
import {useMoney, ShopifyProvider} from '@shopify/hydrogen-react';
import type {MoneyV2} from '@shopify/hydrogen-react/storefront-api-types';

export function App() {
  return (
    // @ts-expect-error intentionally missing the rest of the props
    <ShopifyProvider countryIsoCode="US" languageIsoCode="EN">
      <UsingMoney />
    </ShopifyProvider>
  );
}

function UsingMoney() {
const t = useTranslations("use-money-example");

  const myMoney = {amount: '100', currencyCode: 'USD'} satisfies MoneyV2;
  const money = useMoney(myMoney);
  return (
    <>
      <div>{t('display.localized-money-label', { "moneyLocalizedString": money.localizedString })}</div>
      <div>{t('display.money-without-zeros-label', { "moneyWithoutTrailingZeros": money.withoutTrailingZeros })}</div>
    </>
  );
}
