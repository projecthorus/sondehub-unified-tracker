// noop service worker as we are removing service worker
// https://stackoverflow.com/questions/33704791/how-do-i-uninstall-a-service-worker
self.addEventListener('install', () => {
  self.skipWaiting();
});
