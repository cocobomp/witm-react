// Link preview of invite links (/j/:pin): messengers read these tags without running JS.
const INVITE_CARD = {
  title: "Une partie de QELP t'attend",
  description: 'Une question, chacun vote sur son téléphone, le verdict tombe. Rejoins la table.',
  image: 'https://whoisthemost.com/img/og-invitation.jpg',
};

const setContent = (value) => ({ element: (el) => el.setAttribute('content', value) });

export async function onRequestGet({ request, env }) {
  // Ask for '/', not '/index.html': Pages answers '/index.html' with a 308 to '/',
  // and the guest would land on the home page without the game code.
  const page = await env.ASSETS.fetch(new URL('/', request.url));
  // Anything but the page itself (redirect, error) goes through untouched.
  if (!page.ok || !(page.headers.get('content-type') || '').includes('text/html')) {
    return page;
  }
  return new HTMLRewriter()
    .on('html', { element: (el) => el.setAttribute('lang', 'fr') })
    .on('title', { element: (el) => el.setInnerContent(INVITE_CARD.title) })
    .on('meta[name="description"]', setContent(INVITE_CARD.description))
    .on('meta[property="og:title"]', setContent(INVITE_CARD.title))
    .on('meta[property="og:description"]', setContent(INVITE_CARD.description))
    .on('meta[property="og:image"]', setContent(INVITE_CARD.image))
    .on('head', {
      element: (el) => el.append(
        '<meta property="og:image:width" content="1200" />'
        + '<meta property="og:image:height" content="630" />'
        + '<meta property="og:locale" content="fr_FR" />',
        { html: true },
      ),
    })
    .transform(page);
}
