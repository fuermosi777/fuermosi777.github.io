// Anonymous page and App Store click counts. No cookies, and never URLs, referrers or anything typed.
const visit = window.crypto?.randomUUID?.();

function track(event, placement) {
  if (location.hostname !== 'liuhao.im' || !visit || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  fetch('https://us.i.posthog.com/i/v0/e/', {
    method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
    body: JSON.stringify({
      api_key: 'phc_qUUyiZJ8a9U5mxwK6scX7oE4PxUZnmWpBZbEHXiCaMNK',
      event,
      // env keeps web visits out of the app's release numbers.
      properties: { distinct_id: visit, $process_person_profile: false, $geoip_disable: true,
        env: 'web', platform: 'web', page: document.body.dataset.page, placement }
    })
  }).catch(() => {});
}

for (const link of document.querySelectorAll('a[href*="id6824162318"]')) {
  link.addEventListener('click', () => track('Web App Store Clicked', link.dataset.placement));
}
track('Web Page Viewed');
