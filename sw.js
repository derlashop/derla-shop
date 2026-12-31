
self.addEventListener('push', function(event) {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: 'Pesan Baru Derla Shop', body: 'Ada pesan baru dari pelanggan.' };
  }

  const title = data.title || 'Pesan Baru Derla Shop';

  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || 'Ada pesan baru dari pelanggan.',
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      data: {
        url: data.url || '/?admin=1'
      },
      vibrate: [200, 100, 200],
      tag: 'derla-chat-message',
      renotify: true
    })
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();

  const targetUrl = new URL(
    event.notification.data?.url || '/?admin=1',
    self.location.origin
  ).href;

  event.waitUntil(
    clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    }).then(function(windowClients) {
      for (const client of windowClients) {
        if (client.url.startsWith(self.location.origin)) {
          return client.focus().then(function() {
            return client.navigate(targetUrl);
          });
        }
      }

      return clients.openWindow(targetUrl);
    })
  );
});
