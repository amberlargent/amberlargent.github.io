(() => {
  const finish = () => {
    document.documentElement.classList.add('intro-finished');
    try { sessionStorage.setItem('amber-intro-v1', 'seen'); } catch (_) {}
  };
  const skip = document.querySelector('.intro-skip');
  skip?.addEventListener('click', finish);
  document.addEventListener('keydown', finish, {once:true});
  document.addEventListener('focusin', e => { if (e.target !== skip) finish(); });
  setTimeout(finish, 2100);
})();