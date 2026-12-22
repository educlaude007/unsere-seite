// Empfängt Mitteilungen, auch wenn die Seite zu ist. Speichert nichts zwischen.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.titel || 'Erinnerung', { body: d.text || 'Heute steht etwas an.' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const offen = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (offen.length) return offen[0].focus();
    return self.clients.openWindow('./');
  })());
});
