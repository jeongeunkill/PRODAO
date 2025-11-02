// app.js
document.addEventListener('DOMContentLoaded', () => {
    // 1) 스크롤 컨테이너(실제로 스크롤이 나는 엘리먼트) 지정
    //    .container에 height:100vh; overflow-y:auto; 같은 스타일이 있다면
    //    여기를 container로 바꾸는 게 정확합니다.
    const scroller = document.querySelector('.container') || document.scrollingElement || document.documentElement;
  
    // 2) 버튼 클릭(이벤트 위임)
    const nav = document.querySelector('.navigation');
    if (!nav) {
      console.warn('[nav] .navigation 엘리먼트를 못 찾았어요.');
      return;
    }
  
    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-btn');
      if (!btn) return;
  
      const id = btn.getAttribute('data-go');
      const target = document.getElementById('page' + id);
      if (!target) {
        console.warn(`[nav] 대상 섹션 #page${id} 이(가) 없어요.`);
        return;
      }
  
      // 스크롤 컨테이너 기준으로 스무스 스크롤
      // container가 스크롤 컨테이너인 경우엔 아래처럼 좌표 이동이 더 확실합니다.
      const top = target.offsetTop;
      scroller.scrollTo({ top, behavior: 'smooth' });
    });
  
    // 3) 키보드 좌/우 이동
    const pages = Array.from(document.querySelectorAll('.page'));
    const idToIndex = new Map(pages.map((sec, i) => [sec.id, i]));
    let currentIndex = 0;
  
    const goIndex = (idx) => {
      const clamped = Math.max(0, Math.min(pages.length - 1, idx));
      const el = pages[clamped];
      if (!el) return;
      scroller.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
      currentIndex = clamped;
    };
  
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') goIndex(currentIndex + 1);
      if (e.key === 'ArrowLeft')  goIndex(currentIndex - 1);
    });
  
    // 4) 초기 현재 페이지 계산(로드 시점 기준)
    const updateCurrent = () => {
      const scrollTop = scroller === document.documentElement || scroller === document.body
        ? window.scrollY
        : scroller.scrollTop;
  
      let nearest = 0, dist = Infinity;
      pages.forEach((p, i) => {
        const d = Math.abs(p.offsetTop - scrollTop);
        if (d < dist) { dist = d; nearest = i; }
      });
      currentIndex = nearest;
    };
  
    updateCurrent();
    scroller.addEventListener('scroll', () => {
      // 스크롤 중 현재 인덱스 갱신(부드럽게)
      clearTimeout(scroller._tid);
      scroller._tid = setTimeout(updateCurrent, 100);
    });
  });
  