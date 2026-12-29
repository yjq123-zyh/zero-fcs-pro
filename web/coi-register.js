if (!window.crossOriginIsolated && location.protocol === 'https:' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./coi-serviceworker.js').then(function (reg) {
    function reloadOnce() {
      try {
        if (sessionStorage.getItem('coiReloaded') === '1') return;
        sessionStorage.setItem('coiReloaded', '1');
      } catch (e) {}
      location.reload();
    }
    if (reg.active) {
      reloadOnce();
      return;
    }
    reg.addEventListener('updatefound', function () {
      var w = reg.installing;
      if (w) {
        w.addEventListener('statechange', function () {
          if (w.state === 'activated') reloadOnce();
        });
      }
    });
  }).catch(function () {});
} else if (window.crossOriginIsolated) {
  try { sessionStorage.removeItem('coiReloaded'); } catch (e) {}
}
