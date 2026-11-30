import DOMPurify from 'isomorphic-dompurify';

const TRUSTED_IFRAME_SRC =
  /^https:\/\/(www\.youtube\.com\/embed\/|player\.vimeo\.com\/video\/)/i;

let hooksRegistered = false;

function ensureHooks() {
  if (hooksRegistered) return;
  hooksRegistered = true;

  DOMPurify.addHook('uponSanitizeElement', (node, data) => {
    if (data.tagName === 'iframe') {
      const el = node as Element;
      const src = el.getAttribute?.('src') || '';
      if (!TRUSTED_IFRAME_SRC.test(src)) {
        el.parentNode?.removeChild(el);
      }
    }
  });
}

/**
 * Sanitizes rich-text HTML from CMS/database before rendering with dangerouslySetInnerHTML.
 * Uses DOMPurify and restricts iframes to trusted YouTube/Vimeo video embeds.
 */
export function sanitizeHtml(html: string | null | undefined): string {
  if (!html) return '';
  ensureHooks();

  return DOMPurify.sanitize(html, {
    ADD_TAGS: ['iframe'],
    ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling', 'target', 'rel'],
    FORBID_TAGS: ['script', 'style', 'object', 'embed', 'applet', 'base', 'meta', 'link', 'form'],
  });
}
