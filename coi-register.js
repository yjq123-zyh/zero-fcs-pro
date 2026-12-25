if (!window.crossOriginIsolated && location.protocol === 'https:' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./coi-serviceworker.js').then(function (reg) {
    if (reg.active && !navigator.serviceWorker.controller) location.reload();
    reg.addEventListener('updatefound', function () {
      var w = reg.installing;
      if (w) {
        w.addEventListener('statechange', function () {
          if (w.state === 'activated' && !navigator.serviceWorker.controller) location.reload();
        });
      }
    });
  }).catch(function () {});
}
