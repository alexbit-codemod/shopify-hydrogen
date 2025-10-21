import { useTranslations } from "next-intl";
import {parseMetafield, type ParsedMetafields} from '@shopify/hydrogen-react';
import type {Metafield} from '@shopify/hydrogen-react/storefront-api-types';

export function DateMetafield({metafield}: {metafield: Metafield}) {
const t = useTranslations("parse-metafield-example");

  const parsedMetafield = parseMetafield<ParsedMetafields['date']>(metafield);

  return <div>{t('labels.date-prefix')}{parsedMetafield.parsedValue?.toDateString()}</div>;
}

export function VariantReferenceMetafield({metafield}: {metafield: Metafield}) {
const t = useTranslations("parse-metafield-example");

  const parsedMetafield =
    parseMetafield<ParsedMetafields['variant_reference']>(metafield);

  return <div>{t('labels.variant-title', { "parsedMetafieldParsedValueTitle": parsedMetafield.parsedValue?.title })}</div>;
}

export function ListCollectionReferenceMetafield({
  metafield,
}: {
  metafield: Metafield;
}) {
const t = useTranslations("parse-metafield-example");

  const parsedMetafield =
    parseMetafield<ParsedMetafields['list.collection_reference']>(metafield);

  return (
    <div>{t('labels.first-collection-title', { "parsedMetafieldParsedValue0Title": parsedMetafield.parsedValue?.[0].title })}
    </div>
  );
}
