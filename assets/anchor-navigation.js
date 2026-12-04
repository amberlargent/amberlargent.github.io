(() => {
  const header = document.querySelector('.site-header');
  const root = document.documentElement;
  function measure() {
    root.style.setProperty('--anchor-offset', `${Math.ceil(header?.getBoundingClientRect().height || 0) + 20}px`);
  }
  function alignInitialHash() {
    measure();
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({behavior:'instant', block:'start'});
  }
  measure();
  if (header) new ResizeObserver(measure).observe(header);
  window.addEventListener('load', () => document.fonts.ready.then(alignInitialHash), {once:true});
})();
