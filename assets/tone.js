/* LSST@Asia 2027: background tone from the visitor's local clock.
   day   10:00-15:59  lighter sky
   night 19:00-05:59  darker sky
   morning and late afternoon (06:00-09:59, 16:00-18:59)  the middle tone
   Load it with a plain <script> in <head>, so the tone is set before the first paint.
   No location is used. Without JavaScript the page keeps the middle tone.
   For testing, add ?tone=day, ?tone=mid or ?tone=night to the address. */
(function () {
  var root = document.documentElement;
  var TONES = { day: true, mid: true, night: true };
  function forced() {
    var t = null;
    try { t = new URLSearchParams(location.search).get('tone'); } catch (e) {}
    if (!t) { try { t = sessionStorage.getItem('lsst-tone'); } catch (e) {} }   // set only by the review switcher
    return TONES[t] ? t : null;
  }
  function byClock() {
    var h = new Date().getHours();
    if (h >= 10 && h < 16) return 'day';
    if (h >= 19 || h < 6) return 'night';
    return 'mid';
  }
  function apply() { root.setAttribute('data-tone', forced() || byClock()); }
  window.LSSTTone = { apply: apply, byClock: byClock };
  apply();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) apply(); });
})();
