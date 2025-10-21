import { useTranslations } from "next-intl";
import {Analytics} from '@shopify/hydrogen';

export default function Promotion() {
const t = useTranslations("analytics-custom-view-example");

  return (
    <div className="promotion">
      <h1>{t('headings.promotion-page')}</h1>
      <Analytics.CustomView
        type="custom_promotion_viewed"
        data={{
          promotion: {
            id: '123',
          },
        }}
      />
    </div>
  );
}
