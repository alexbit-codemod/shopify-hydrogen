import { useTranslations } from "next-intl";
import {useLoaderData} from 'react-router';
import type {LinksFunction} from 'react-router';
import type {Shop} from '@shopify/hydrogen-react/storefront-api-types';
import {HydrogenLogoBaseBW} from '../components/HydrogenLogoBaseBW.jsx';
import {HydrogenLogoBaseColor} from '../components/HydrogenLogoBaseColor.jsx';
import {IconGithub} from '../components/IconGithub.jsx';
import {IconTwitter} from '../components/IconTwitter.jsx';
import {IconBanner} from '../components/IconBanner.jsx';
import {IconError} from '../components/IconError.jsx';
import favicon from '../assets/favicon.svg';
import interVariableFontWoff2 from '../assets/inter-variable-font.woff2';
import jetbrainsmonoVariableFontWoff2 from '../assets/jetbrainsmono-variable-font.woff2';
import type {I18nBase, StorefrontClient} from '@shopify/hydrogen';

interface AppLoadContext {
  storefront: StorefrontClient<I18nBase>['storefront'];
}

export const links: LinksFunction = () => [
  {
    rel: 'icon',
    type: 'image/svg+xml',
    href: favicon,
  },
  {
    rel: 'preload',
    href: interVariableFontWoff2,
    as: 'font',
    type: 'font/ttf',
    crossOrigin: 'anonymous',
  },
  {
    rel: 'preload',
    href: jetbrainsmonoVariableFontWoff2,
    as: 'font',
    type: 'font/ttf',
    crossOrigin: 'anonymous',
  },
];

export async function loader({
  context: {storefront},
}: {
  context: AppLoadContext;
}) {
  const layout = await storefront.query<{shop: Shop}>(LAYOUT_QUERY);
  return {layout, isMockShop: storefront.getApiUrl().includes('mock.shop')};
}

export const HYDROGEN_SHOP_ID = 'gid://shopify/Shop/55145660472';

export function ErrorBoundary() {
  return <ErrorPage />;
}

export default function Index() {
const t = useTranslations("storefront-welcome");

  const {
    isMockShop,
    layout: {shop},
  } = useLoaderData<typeof loader>();

  let {name: shopName, id: shopId} = shop;

  const configDone = shopId !== HYDROGEN_SHOP_ID && !isMockShop;
  if (isMockShop || !shopName) shopName = 'Hydrogen';

  return (
    <>
      <Layout shopName={shopName}>
        {configDone ? <HydrogenLogoBaseColor /> : <HydrogenLogoBaseBW />}
        <h1>{t('greetings.hello-shop', { "shopName": shopName })}</h1>
        <p>{t('headings.welcome-message')}</p>

        <section className="Banner">
          <div>
            <IconBanner />
            <h2>
              {t('banners.action-title', { configDone })}
            </h2>
          </div>
          {configDone ? (
            <p>
              {t('banners.no-home-route-description')}<br />
              {t.rich('banners.setup-instructions-with-link', {
                component0: (chunks) => <code>{chunks}</code>
              })}
              <CreateRoutesLink />
            </p>
          ) : (
            <p>
              {t('banners.no-token-description')}<br />
              <br />
              {t.rich('banners.token-setup-instructions', {
                component0: (chunks) => <code>npx shopify hydrogen link && npx shopify hydrogen env pull</code>,
                component1: (chunks) => <code>{chunks}</code>
              })}
              <br />
              {t.rich('banners.environment-variables-link-text', {
                component0: (chunks) => <a
                  target="_blank"
                  rel="norefferer noopener"
                  href="https://shopify.dev/docs/custom-storefronts/hydrogen/environment-variables"
                >{chunks}</a>
              })} and <CreateRoutesLink />.
            </p>
          )}
        </section>
        <ResourcesLinks />
      </Layout>
    </>
  );
}

function CreateRoutesLink() {
const t = useTranslations("storefront-welcome");

  return (
    <a
      target="_blank"
      rel="norefferer noopener"
      href="https://shopify.dev/docs/custom-storefronts/hydrogen/building/begin-development#step-4-create-a-route"
    >{t('links.creating-routes')}</a>
  );
}

function ErrorPage() {
const t = useTranslations("storefront-welcome");

  return (
    <>
      <Layout shopName="Hydrogen">
        <HydrogenLogoBaseBW />
        <h1>{t('error.fallback-greeting')}</h1>
        <p>{t('error.fallback-welcome')}</p>
        <section className="Banner ErrorBanner">
          <div>
            <IconError />
            <h2>{t('error.storefront-problem-title')}</h2>
          </div>
          <p>
            {t.rich('error.domain-token-check-instructions', {
              component0: (chunks) => <code>{chunks}</code>,
              component1: (chunks) => <a
                target="_blank"
                rel="norefferer noopener"
                href="https://shopify.dev/docs/custom-storefronts/hydrogen/environment-variables"
              >{chunks}</a>
            })}
          </p>
        </section>
        <ResourcesLinks />
      </Layout>
    </>
  );
}

function ResourcesLinks() {
const t = useTranslations("storefront-welcome");

  return (
    <>
      <section className="Links">
        <h2>{t('sections.start-building-title')}</h2>
        <ul>
          <li>
            <a
              target="_blank"
              rel="norefferer noopener"
              href="https://shopify.dev/custom-storefronts/hydrogen/building/collection-page"
            >{t('links.collection-template')}</a>
          </li>
          <li>
            <a
              target="_blank"
              rel="norefferer noopener"
              href="https://shopify.dev/custom-storefronts/hydrogen/building/product-details-page"
            >{t('links.product-template')}</a>
          </li>
          <li>
            <a
              target="_blank"
              rel="norefferer noopener"
              href="https://shopify.dev/custom-storefronts/hydrogen/building/cart"
            >{t('links.cart')}</a>
          </li>
        </ul>
        <h2>{t('sections.resources-title')}</h2>
        <ul>
          <li>
            <a
              target="_blank"
              rel="norefferer noopener"
              href="https://shopify.dev/custom-storefronts/hydrogen"
            >{t('links.hydrogen-docs')}</a>
          </li>
          <li>
            <a
              target="_blank"
              rel="norefferer noopener"
              href="https://shopify.dev/custom-storefronts/hydrogen/project-structure"
            >{t('links.remix-project-structure')}</a>
          </li>
          <li>
            <a
              target="_blank"
              rel="norefferer noopener"
              href="https://shopify.dev/custom-storefronts/hydrogen/data-fetching/fetch-data"
            >{t('links.data-queries-fetching')}</a>
          </li>
        </ul>
      </section>
    </>
  );
}

function Layout({
  shopName,
  children,
}: {
  shopName: string;
  children: React.ReactNode;
}) {
const t = useTranslations("storefront-welcome");

  return (
    <>
      <header>
        <h1>{shopName?.toUpperCase()}</h1>
        <p>{t('layout.dev-mode-badge')}</p>
        <nav>
          <a
            target="_blank"
            rel="norefferer noopener"
            href="https://github.com/Shopify/hydrogen"
          >
            <IconGithub />
          </a>
          <a
            target="_blank"
            rel="norefferer noopener"
            href="https://twitter.com/shopifydevs?lang=en"
          >
            <IconTwitter />
          </a>
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <div>
          <a
            href="https://shopify.com"
            target="_blank"
            rel="noreferrer noopener"
          >{t('footer.powered-by-shopify')}</a>
        </div>
      </footer>
    </>
  );
}

const LAYOUT_QUERY = `#graphql
  query layout {
    shop {
      name
      id
    }
  }
`;
