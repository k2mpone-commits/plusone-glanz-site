
document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('igSlider');
    const prevBtn = document.getElementById('igPrev');
    const nextBtn = document.getElementById('igNext');
  
    if (!slider || !prevBtn || !nextBtn) return;
  
    const slides = Array.from(slider.querySelectorAll('.ig-slide'));
  
    let currentIndex = 0;
  
    // スライドを指定した位置へ移動
    function moveSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
  
      const target = slides[currentIndex];
  
      slider.scrollTo({
        left: target.offsetLeft - slider.offsetLeft,
        behavior: 'smooth'
      });
    }
  
    // NEXTボタン
    nextBtn.addEventListener('click', () => {
      moveSlide(currentIndex + 1);
    });
  
    // PREVボタン
    prevBtn.addEventListener('click', () => {
      moveSlide(currentIndex - 1);
    });
  
    // スマホのスワイプ・手動スクロールにも対応
    let scrollTimer;
  
    slider.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
  
      scrollTimer = setTimeout(() => {
        const sliderLeft = slider.getBoundingClientRect().left;
  
        let closestIndex = 0;
        let minDistance = Infinity;
  
        slides.forEach((slide, index) => {
          const distance = Math.abs(
            slide.getBoundingClientRect().left - sliderLeft
          );
  
          if (distance < minDistance) {
            minDistance = distance;
            closestIndex = index;
          }
        });
  
        currentIndex = closestIndex;
      }, 150);
    });
  });


// Instagram埋め込み投稿の読み込み
function loadInstagramEmbeds() {
    if (window.instgrm && window.instgrm.Embeds) {
      window.instgrm.Embeds.process();
    }
  }
  
  // Instagram公式スクリプトを読み込む
  if (!document.querySelector('script[data-instagram-embed]')) {
    const script = document.createElement('script');
  
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.dataset.instagramEmbed = 'true';
  
    script.onload = loadInstagramEmbeds;
  
    document.body.appendChild(script);
  } else {
    loadInstagramEmbeds();
  }
  
  