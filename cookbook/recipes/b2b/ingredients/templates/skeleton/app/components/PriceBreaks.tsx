import { useTranslations } from "next-intl";
import {Money} from '@shopify/hydrogen';
import type {MoneyV2} from '@shopify/hydrogen/storefront-api-types';

type PriceBreak = {
  minimumQuantity: number;
  price: MoneyV2;
};

export type PriceBreaksProps = {
  priceBreaks: PriceBreak[];
};

export function PriceBreaks({priceBreaks}: PriceBreaksProps) {
const t = useTranslations("price-breaks");

  return (
    <>
      <h4>{t('headings.volume-pricing')}</h4>
      <table className="rule-table">
        <thead>
          <tr>
            <th className="table-haeading">{t('table.headers.minimum-quantity')}</th>
            <th className="table-haeading">{t('table.headers.unit-price')}</th>
          </tr>
        </thead>
        <tbody>
          {priceBreaks.map((priceBreak, index) => {
            return (
              <tr key={`price-break-${priceBreak.minimumQuantity}`}>
                <th className="table-item">{priceBreak.minimumQuantity}</th>
                <th className="table-item">
                  <Money data={priceBreak.price} />
                </th>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}