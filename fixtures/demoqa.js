// Fixture khusus DemoQA.
// DemoQA memuat iklan pihak ketiga yang kadang menutupi tombol, sehingga klik
// meleset atau tes timeout. Fixture ini memblokir permintaan ke jaringan iklan
// sebelum setiap tes, supaya hasil tes tidak bergantung pada iklan.
const base = require('@playwright/test');

const AD_HOSTS = /googlesyndication|doubleclick|googletagservices|adservice|adnxs|amazon-adsystem|pubmatic|ezoic|taboola|outbrain/;

const test = base.test.extend({
  page: async ({ page }, use) => {
    await page.route((url) => AD_HOSTS.test(url.hostname), (route) => route.abort());
    await use(page);
  },
});

module.exports = { test, expect: base.expect };
