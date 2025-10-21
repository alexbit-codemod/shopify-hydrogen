import { useTranslations } from "next-intl";
import {useEffect, useState} from 'react';
import type {LinksFunction} from 'react-router';
import {Script} from '@shopify/hydrogen';

import {RequestWaterfall} from '../components/RequestWaterfall.jsx';
import {type ServerEvents} from '../lib/useDebugNetworkServer.jsx';
import {RequestTable} from '../components/RequestTable.jsx';
import {Link} from 'react-router';

import favicon from '../assets/favicon.svg';
import faviconDark from '../assets/favicon-dark.svg';
import {useDebugNetworkServer} from '../lib/useDebugNetworkServer.jsx';
import {RequestDetails} from '../components/RequestDetails.jsx';
import {IconClose} from '../components/IconClose.jsx';
import {IconDiscard} from '../components/IconDiscard.jsx';

import styles from '../assets/debug-network.css?url';

export const links: LinksFunction = () => {
  return [
    {
      rel: 'icon',
      type: 'image/svg+xml',
      href: favicon,
    },
    {
      rel: 'stylesheet',
      href: styles,
    },
  ];
};

const WATERFALL_CONFIG = {
  colors: {
    server: '#2ED389',
    streaming: '#33CCFF',
    subRequest: '#FFCC00',
  },
};

declare global {
  var setActiveEventId: (eventId: string) => void;
}

export default function DebugNetwork() {
  const {
    serverEvents,
    clear,
    timestamp,
    setHidePutRequests,
    setPreserveLog,
    setHideNotification,
  } = useDebugNetworkServer();

  const isEmptyState = serverEvents.mainRequests.length === 0;

  return (
    <div
      id="server-network-timing"
      className={`${serverEvents.hideNotification ? '' : 'withNotification'}`}
    >
      <Script
        src="https://unpkg.com/flame-chart-js@2.3.2/dist/index.min.js"
        suppressHydrationWarning
      />
      <NotificationBanner
        hideNotification={serverEvents.hideNotification}
        setHideNotification={setHideNotification}
      />
      <DebugHeader />
      <div id="main" className={`${isEmptyState ? ' empty' : ''}`}>
        <OptionsAndLegend
          serverEvents={serverEvents}
          clearCallback={clear}
          setHidePutRequests={setHidePutRequests}
          setPreserveLog={setPreserveLog}
        />
        <div id="request-waterfall" className="pad">
          {isEmptyState ? (
            <EmptyState />
          ) : (
            <div className="request-waterfall-chart">
              <RequestWaterfall
                key={timestamp}
                serverEvents={serverEvents}
                config={WATERFALL_CONFIG}
              />
            </div>
          )}
        </div>
        <RequestInfo serverEvents={serverEvents} />
      </div>
    </div>
  );
}

function NotificationBanner({
  hideNotification,
  setHideNotification,
}: {
  hideNotification: boolean | undefined;
  setHideNotification: (hideNotification: boolean) => void;
}) {
const t = useTranslations("subrequest-profiler");

  if (hideNotification) {
    return null;
  }

  return (
    <div className="notification">
      <div id="close-notification">
        <button
          className="plain icon"
          onClick={() => {
            setHideNotification(true);
          }}
        >
          <IconClose />
        </button>
      </div>
      <p>{t('notifications.disable-cache-note')}</p>
    </div>
  );
}

function EmptyState() {
const t = useTranslations("subrequest-profiler");

  return (
    <div id="empty-view">
      <p className="text-large bold">{t('empty-state.navigate-heading')}</p>
      <p className="text-normal">{t('empty-state.open-localhost-description')}</p>
      <Link to="/" target="_blank" className="link-margin-top">
        <button className="primary">{t('buttons.open-app')}</button>
      </Link>
    </div>
  );
}

function DebugHeader() {
const t = useTranslations("subrequest-profiler");

  return (
    <header className="justify-between text-large">
      <div className="flex-row">
        <img className="logo" src={faviconDark} alt={t('images.hydrogen-logo-alt')} />
        <h1>{t('headings.subrequest-profiler')}</h1>
        <span className="pill">{t('badges.development')}</span>
      </div>
    </header>
  );
}

function OptionsAndLegend({
  serverEvents,
  clearCallback,
  setHidePutRequests,
  setPreserveLog,
}: {
  serverEvents: ServerEvents;
  clearCallback: () => void;
  setHidePutRequests: (checked: boolean) => void;
  setPreserveLog: (checked: boolean) => void;
}) {
const t = useTranslations("subrequest-profiler");

  return (
    <div id="options-and-legend" className="justify-between pad">
      <div className="flex-row text-large">
        <button id="buttonClear" onClick={() => clearCallback()}>
          <IconDiscard />
          <span>{t('buttons.clear')}</span>
        </button>
        <div className="form-control">
          <input
            id="hidePutRequests"
            type="checkbox"
            checked={serverEvents.hidePutRequests}
            onChange={(event) => setHidePutRequests(event.target.checked)}
          />
          <label htmlFor="hidePutRequests">{t('controls.hide-put-requests-label')}</label>
        </div>
        <div className="form-control">
          <input
            id="preserveLog"
            type="checkbox"
            checked={serverEvents.preserveLog}
            onChange={(event) => setPreserveLog(event.target.checked)}
          />
          <label htmlFor="preserveLog">{t('controls.preserve-log-label')}</label>
        </div>
      </div>
      <div className="flex-row text-normal gap-small">
        <div className="legend flex-row">
          <p className="bold-1">{t('legend.main-request-title')}</p>
          <p className="flex-row gap-small">
            {t.rich('legend.time-on-server', {
      component0: (chunks) => <span
              className="swatch"
              style={{
                backgroundColor: WATERFALL_CONFIG.colors.server,
              }}
            >{chunks}</span>
    })}</p>
          <p className="flex-row gap-small">
            {t.rich('legend.time-to-stream', {
      component0: (chunks) => <span
              className="swatch"
              style={{
                backgroundColor: WATERFALL_CONFIG.colors.streaming,
              }}
            >{chunks}</span>
    })}</p>
        </div>
        <div className="legend flex-row">
          <p className="flex-row gap-small">
            {t.rich('legend.sub-request', {
      component0: (chunks) => <span
              className="swatch"
              style={{
                backgroundColor: WATERFALL_CONFIG.colors.subRequest,
              }}
            >{chunks}</span>
    })}</p>
        </div>
      </div>
    </div>
  );
}

function RequestInfo({serverEvents}: {serverEvents: ServerEvents}) {
  const [activeEventId, setActiveEventId] = useState<string | undefined>();

  useEffect(() => {
    // Exposing setActiveEventId to the window for the flame chart
    window.setActiveEventId = setActiveEventId;
  }, []);

  useEffect(() => {
    if (!activeEventId) {
      setActiveEventId(undefined);
    }
  }, [activeEventId]);

  return (
    <div id="request-info">
      <div className="overflow-hidden">
        <RequestTable
          serverEvents={serverEvents}
          activeEventId={activeEventId}
          setActiveEventId={setActiveEventId}
        />
      </div>
      <div
        id="request-details-panel"
        className={`${activeEventId ? 'active' : ''}`}
      >
        <RequestDetails
          serverEvents={serverEvents}
          activeEventId={activeEventId}
          setActiveEventId={setActiveEventId}
        />
      </div>
    </div>
  );
}
