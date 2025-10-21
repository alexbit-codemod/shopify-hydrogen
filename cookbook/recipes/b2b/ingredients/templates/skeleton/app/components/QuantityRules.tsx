import { useTranslations } from "next-intl";
import type {Maybe} from '@shopify/hydrogen/customer-account-api-types';

export type QuantityRulesProps = {
  maximum?: Maybe<number> | undefined;
  minimum?: Maybe<number> | undefined;
  increment?: Maybe<number> | undefined;
};

export const hasQuantityRules = (quantityRule?: QuantityRulesProps) => {
  return (
    quantityRule &&
    (quantityRule?.increment != 1 ||
      quantityRule?.minimum != 1 ||
      quantityRule?.maximum)
  );
};

export function QuantityRules({
  maximum,
  minimum,
  increment,
}: QuantityRulesProps) {
const t = useTranslations("quantity-rules");

  return (
    <>
      <h4>{t('headings.title')}</h4>
      <table className="rule-table">
        <thead>
          <tr>
            <th className="table-haeading">{t('table.headers.increment')}</th>
            <th className="table-haeading">{t('table.headers.minimum')}</th>
            <th className="table-haeading">{t('table.headers.maximum')}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th className="table-item">{increment}</th>
            <th className="table-item">{minimum}</th>
            <th className="table-item">{maximum}</th>
          </tr>
        </tbody>
      </table>
    </>
  );
}