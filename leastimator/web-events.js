const campaignURL = 'https://apps.apple.com/app/apple-store/id1228501014?pt=106374838&ct=web&mt=8';
const storeLinks = document.querySelectorAll('a[href*="apps.apple.com/"][href*="id1228501014"]');
const page = document.body.dataset.page;
const visit = window.crypto?.randomUUID?.();

export function track(event, placement) {
  if (location.hostname !== 'liuhao.im' || !visit || navigator.globalPrivacyControl ||
      navigator.doNotTrack === '1') return;

  // In-memory page identifier only. Never send inputs, URLs, or referrers.
  fetch('https://us.i.posthog.com/i/v0/e/', {
    method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
    body: JSON.stringify({
      api_key: 'phc_zwypi98ZUAaYbRD86pYr6c2tdgEU3GKefPawrjk4tr8u',
      event,
      properties: { distinct_id: visit, $process_person_profile: false, $geoip_disable: true,
        platform: 'web', page, placement }
    })
  }).catch(() => {});
}

for (const link of storeLinks) {
  if (campaignURL) link.href = campaignURL;
  link.addEventListener('click', () => track('Web App Store Clicked', link.dataset.placement));
}
track('Web Page Viewed');
