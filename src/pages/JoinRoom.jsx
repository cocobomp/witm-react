import { useCallback, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEO from '../components/seo/SEO';
import Section from '../components/ui/Section';
import StoreBadges from '../components/ui/StoreBadges';
import {
  buildAppStoreUrl,
  buildGooglePlayUrl,
  buildJoinDeepLink,
  JOIN_INVITER_PARAM,
  STORE_CAMPAIGNS,
} from '../constants/links';
import { copyText } from '../utils/clipboard';
import { parseInviterName } from '../utils/inviterName';
import { copyTextFor, displayPin, parseJoinPin } from '../utils/pinFormat';
import { currentMobilePlatform, MOBILE_PLATFORMS } from '../utils/platform';

const COPIED_FEEDBACK_MS = 2000;

/** The app's own colours (welcome screen « Léa t'invite ! »). */
const APP_VIOLET = '#6C5CE7';
const EASE_OUT = [0.22, 1, 0.36, 1];

function storeUrlFor(platform) {
  return platform === MOBILE_PLATFORMS.android
    ? buildGooglePlayUrl(STORE_CAMPAIGNS.join)
    : buildAppStoreUrl(STORE_CAMPAIGNS.join);
}

function rise(delay) {
  return {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3, delay, ease: EASE_OUT },
  };
}

/**
 * « Installer et rejoindre »: copies « WITM 42 » (the text the app's « Coller
 * le code » recognises, unchanged) then opens this phone's store. Once
 * installed, the code waits in the clipboard.
 */
function InstallAndJoinButton({ pin, platform, label }) {
  const handleClick = useCallback(async () => {
    await copyText(copyTextFor(pin));
    window.location.href = storeUrlFor(platform);
  }, [pin, platform]);

  return (
    <button
      type="button"
      onClick={handleClick}
      style={{ backgroundColor: APP_VIOLET }}
      className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-7 py-4 rounded-2xl text-white text-lg font-bold shadow-lg shadow-black/10 active:scale-[0.97] hover:brightness-110 transition-all duration-200 ease-out"
    >
      {label}
    </button>
  );
}

/** The pink card of the app's invitation: who invites, and the code. */
function InviteCard({ pin, inviterName, t }) {
  const [isCopied, setIsCopied] = useState(false);
  const code = displayPin(pin);
  const title = inviterName ? t('titleWithInviter', { name: inviterName }) : t('title');

  const handleCopy = useCallback(async () => {
    if (!(await copyText(copyTextFor(pin)))) return;
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), COPIED_FEEDBACK_MS);
  }, [pin]);

  return (
    <motion.div
      {...rise(0)}
      className="rounded-3xl bg-[#FFE1EC] px-6 py-7 sm:px-8 text-center shadow-[2px_2px_0_#2D2A3E] border-[1.5px] border-[#2D2A3E] mb-6"
    >
      <h1 className="text-3xl sm:text-4xl font-bold text-[#2D2A3E] mb-2 tracking-tight break-words">
        {title}
      </h1>
      <p className="text-[#5B5670] mb-5 leading-relaxed">{t('subtitle')}</p>
      <span className="block text-xs font-bold uppercase tracking-widest text-[#5B5670]">
        {t('codeLabel')}
      </span>
      <span
        aria-label={`${t('codeLabel')}: ${code.split('').join(' ')}`}
        className="block text-5xl sm:text-6xl font-bold tracking-[0.3em] text-[#2D2A3E] select-all"
      >
        {code}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        aria-live="polite"
        style={{ color: APP_VIOLET }}
        className="mt-2 inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold hover:bg-white/60 transition-colors duration-200 ease-out"
      >
        {isCopied ? t('copied') : t('copyCode')}
      </button>
    </motion.div>
  );
}

/** Installe, ouvre, colle le code: what happens after the button. */
function Steps({ t }) {
  const steps = [t('step1'), t('step2'), t('step3')];
  return (
    <motion.ol {...rise(0.15)} className="flex flex-col gap-2 text-left mb-6">
      {steps.map((step, index) => (
        <li key={step} className="flex items-center gap-3 text-[#2D2A3E]">
          <span
            style={{ backgroundColor: APP_VIOLET }}
            className="shrink-0 w-7 h-7 rounded-full text-white text-sm font-bold inline-flex items-center justify-center"
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <span>{step}</span>
        </li>
      ))}
    </motion.ol>
  );
}

/** On a computer there is no store to open: the badges, on the app's violet. */
function ComputerInstall({ t }) {
  return (
    <div style={{ backgroundColor: APP_VIOLET }} className="rounded-3xl p-6 text-left">
      <p className="text-white/90 mb-4 leading-relaxed">{t('computerHint')}</p>
      <StoreBadges campaign={STORE_CAMPAIGNS.join} />
    </div>
  );
}

function ValidInvite({ pin, inviterName, deepLink, t }) {
  const platform = currentMobilePlatform();

  return (
    <div className="max-w-md mx-auto">
      <InviteCard pin={pin} inviterName={inviterName} t={t} />
      <motion.div {...rise(0.1)} className="mb-6">
        {platform ? (
          <InstallAndJoinButton pin={pin} platform={platform} label={t('installAndJoin')} />
        ) : (
          <ComputerInstall t={t} />
        )}
      </motion.div>
      <Steps t={t} />
      <p className="text-center">
        <a
          href={deepLink}
          style={{ color: APP_VIOLET }}
          className="inline-flex items-center min-h-[44px] px-3 text-sm font-semibold underline underline-offset-4"
        >
          {t('haveApp')}
        </a>
      </p>
    </div>
  );
}

function InvalidInvite({ t }) {
  return (
    <div className="text-center py-16 sm:py-24 max-w-lg mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 tracking-tight">
        {t('invalidTitle')}
      </h1>
      <p className="text-gray-500 mb-10 leading-relaxed">{t('invalidDescription')}</p>
      <div className="rounded-3xl bg-gradient-to-br from-primary to-accent p-8 sm:p-10 text-left shadow-xl shadow-primary/20">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">{t('noAppTitle')}</h2>
        <p className="text-white/80 mb-6 leading-relaxed">{t('noAppDescription')}</p>
        <StoreBadges campaign={STORE_CAMPAIGNS.join} />
      </div>
    </div>
  );
}

/**
 * Web fallback of the invite link `whoisthemost.com/j/<code>?n=<host>`, for
 * people without the app (audit croissance-retour-01): someone who has it was
 * taken to it by the link already, so the page leads with « Installer et
 * rejoindre » and keeps « J'ai déjà l'app » as a small link. It never tries
 * to open the app by itself: on an iPhone without it, Safari shows an error.
 */
export default function JoinRoom() {
  const { pin: rawPin } = useParams();
  const [searchParams] = useSearchParams();
  const { t, i18n } = useTranslation('join');

  const pin = parseJoinPin(rawPin);
  const inviterName = parseInviterName(searchParams.get(JOIN_INVITER_PARAM));
  const deepLink = pin ? buildJoinDeepLink(pin, inviterName) : null;

  return (
    <Section className="bg-[#FBF6EE] !py-8 sm:!py-16">
      <SEO
        title={t('meta.title')}
        description={t('meta.description')}
        lang={i18n.language}
      />
      {pin ? (
        <ValidInvite
          pin={pin}
          inviterName={inviterName}
          deepLink={deepLink}
          t={t}
        />
      ) : (
        <InvalidInvite t={t} />
      )}
    </Section>
  );
}
