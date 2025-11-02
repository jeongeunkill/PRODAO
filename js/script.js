// Smooth nav (supports data-go)
document.querySelectorAll('.nav-btn').forEach(btn=>{
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-go');
    const target = document.getElementById('page'+id);
    if(target){
      target.scrollIntoView({ behavior:'smooth', block:'center' });
    }
  });
});

// Keyboard nav (←/→)
let current = 1;
const maxPage = 11;
const go = n => {
  current = Math.min(maxPage, Math.max(1, n));
  const el = document.getElementById('page'+current);
  if(el) el.scrollIntoView({behavior:'smooth', block:'center'});
};
document.addEventListener('keydown', (e)=>{
  if(e.key === 'ArrowRight') go(current+1);
  if(e.key === 'ArrowLeft')  go(current-1);
});
