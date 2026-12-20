import test from 'node:test';
import assert from 'node:assert/strict';
import { safeRedirectPath } from '../admin-auth';
import { sanitizeHtml } from '../sanitize-html';

test('safeRedirectPath allows internal relative paths and blocks external/protocol-relative redirects', () => {
  assert.equal(safeRedirectPath('/admin/news', '/admin/dashboard'), '/admin/news');
  assert.equal(safeRedirectPath('//evil.com', '/admin/dashboard'), '/admin/dashboard');
  assert.equal(safeRedirectPath('https://evil.com', '/admin/dashboard'), '/admin/dashboard');
  assert.equal(safeRedirectPath('', '/admin/dashboard'), '/admin/dashboard');
  assert.equal(safeRedirectPath(null, '/admin/dashboard'), '/admin/dashboard');
});

test('sanitizeHtml strips scripts and untrusted iframes while preserving trusted YouTube embeds', () => {
  assert.equal(sanitizeHtml(null), '');
  assert.equal(
    sanitizeHtml('<p>Hello</p><script>alert(1)</script>'),
    '<p>Hello</p>',
  );
  assert.equal(
    sanitizeHtml('<iframe src="https://evil.com/phish"></iframe><p>Safe</p>'),
    '<p>Safe</p>',
  );
  const yt = '<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" allowfullscreen></iframe>';
  assert.match(sanitizeHtml(yt), /https:\/\/www\.youtube\.com\/embed\/dQw4w9WgXcQ/);
});
