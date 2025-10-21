import { useTranslations } from "next-intl";
export function BundleBadge() {
const t = useTranslations("bundle-badge");

  return (
    <div
      style={{
        position: 'absolute',
        padding: '.5rem .75rem',
        fontSize: '11px',
        backgroundColor: '#10804c',
        color: 'white',
        top: '1rem',
        right: '1rem',
      }}
    >{t('labels.bundle')}</div>
  );
}
