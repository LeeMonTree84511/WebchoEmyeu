const scene = document.getElementById('scene');
  const burst = document.getElementById('burst');
  const symbols = ['🌸','🌺','💗','💖','⭐','✨','🌷','💐'];
  let opened = false;

  function spawnParticles(count){
    for(let i = 0; i < count; i++){
      const el = document.createElement('div');
      el.className = 'particle';
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];

      // spread outward in a roughly circular / upward field
      const angle = Math.random() * Math.PI * 2;
      const dist = 160 + Math.random() * 260;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 60; // bias upward slightly
      const ts = 0.6 + Math.random() * 0.9;
      const tr = (Math.random() * 140 - 70) + 'deg';
      const dur = 1.1 + Math.random() * 0.9;
      const delay = Math.random() * 0.35;

      el.style.setProperty('--tx', tx + 'px');
      el.style.setProperty('--ty', ty + 'px');
      el.style.setProperty('--ts', ts);
      el.style.setProperty('--tr', tr);
      el.style.fontSize = (18 + Math.random() * 16) + 'px';
      el.style.animationDuration = dur + 's';
      el.style.animationDelay = delay + 's';

      burst.appendChild(el);

      setTimeout(() => el.remove(), (dur + delay) * 1000 + 200);
    }
  }

  const slide2 = document.getElementById('content');
  const musicPill = document.getElementById('musicPill');
  const bgAudio = document.getElementById('bgAudio');

  scene.addEventListener('click', () => {
    if(opened) return;
    opened = true;
    scene.classList.add('opened');
    spawnParticles(36);

    // chuyển sang slide 2 sau khi hộp quà bay lên + hoa tỏa ra xong
    setTimeout(() => {
      slide2.classList.add('visible');
    }, 1000);
  });

  // nút nhạc: bấm để play/pause
  musicPill.addEventListener('click', () => {
    if(bgAudio.paused){
      bgAudio.play().catch(() => {
        // trình duyệt chặn autoplay hoặc chưa có file nhạc — bỏ qua lỗi im lặng
      });
      musicPill.classList.add('playing');
    } else {
      bgAudio.pause();
      musicPill.classList.remove('playing');
    }
  });
  // nút tha thứ ở slide cuối — 2 lựa chọn
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  const loveReveal = document.getElementById('loveReveal');
  const finalBurst = document.getElementById('finalBurst');
  const heartSymbols = ['💗','💖','💕','✨','🌸'];
  let growLevel = 1;
  const maxGrow = window.innerWidth < 480 ? 1.8 : 2.6;
  const growStep = 0.22;

  function spawnFinalHearts(count){
    for(let i = 0; i < count; i++){
      const el = document.createElement('div');
      el.className = 'particle';
      el.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

      const angle = Math.random() * Math.PI * 2;
      const dist = 140 + Math.random() * 240;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 50;
      const ts = 0.6 + Math.random() * 0.9;
      const tr = (Math.random() * 140 - 70) + 'deg';
      const dur = 1.1 + Math.random() * 0.9;
      const delay = Math.random() * 0.3;

      el.style.setProperty('--tx', tx + 'px');
      el.style.setProperty('--ty', ty + 'px');
      el.style.setProperty('--ts', ts);
      el.style.setProperty('--tr', tr);
      el.style.fontSize = (18 + Math.random() * 16) + 'px';
      el.style.animationDuration = dur + 's';
      el.style.animationDelay = delay + 's';

      finalBurst.appendChild(el);
      setTimeout(() => el.remove(), (dur + delay) * 1000 + 200);
    }
  }

  // bấm "không tha thứ" → nút "tha thứ" to dần lên
  noBtn.addEventListener('click', () => {
    if(yesBtn.classList.contains('done')) return;
    growLevel = Math.min(growLevel + growStep, maxGrow);
    yesBtn.style.setProperty('--grow', growLevel);
  });

  // bấm "tha thứ" → hiện chữ "Yêu em thật lớn" + nổ tim
  yesBtn.addEventListener('click', () => {
    if(yesBtn.classList.contains('done')) return;
    yesBtn.classList.add('done');
    yesBtn.textContent = 'Cảm ơn em 🥹💗';
    noBtn.disabled = true;
    loveReveal.classList.add('show');
    spawnFinalHearts(30);
  });

  // ============ SLIDE 5: hộp quà ảnh bí mật ============


  
  const GIFT_DATA = {
    '1': {
      title: 'khoảnh khắc yêu thích',
      color: '#e07f9a',
      colorDeep: '#c25a82',
      photos: [
        'hopqua.jpg',
        'hopquabimat.jpg',

      ]
    },
  };

  

  

  const giftGridView = document.getElementById('giftGridView');
  const giftDetailView = document.getElementById('giftDetailView');
  const giftBackBtn = document.getElementById('giftBackBtn');
  const openAllBtn = document.getElementById('openAllBtn');
  const miniGiftWrap = document.getElementById('miniGiftWrap');
  const miniGiftLid = document.getElementById('miniGiftLid');
  const miniGiftBody = document.getElementById('miniGiftBody');
  const miniBow = document.getElementById('miniBow');
  const giftHint = document.getElementById('giftHint');
  const miniRevealGroups = document.getElementById('miniRevealGroups');

  function openGiftDetail(){
    miniGiftWrap.style.setProperty('--gift-c', 'linear-gradient(135deg,#e07f9a,#a97fe0)');
    miniGiftBody.style.background = 'linear-gradient(135deg,#e07f9a,#a97fe0)';
    miniGiftWrap.style.setProperty('--gift-c-deep', '#c25a82');
    miniGiftLid.style.background = 'linear-gradient(90deg,#c25a82,#c48730)';
    miniBow.style.setProperty('--gift-c-deep', '#c25a82');

    miniGiftWrap.classList.remove('opened');
    giftHint.textContent = 'chạm vào hộp quà để mở';
    miniRevealGroups.innerHTML = '';

    miniGiftWrap.onclick = openMiniBox;

    giftGridView.classList.add('hidden');
    giftDetailView.classList.remove('hidden');
  }

 function openMiniBox() {
  if (miniGiftWrap.classList.contains('opened')) return;
  miniGiftWrap.classList.add('opened');
  miniGiftWrap.onclick = null;
  giftHint.textContent = '';

  Object.keys(GIFT_DATA).forEach((id, gIdx) => {
    const data = GIFT_DATA[id];

    const group = document.createElement('div');
    group.className = 'mini-reveal-group';

    const groupTitle = document.createElement('p');
    groupTitle.className = 'mini-reveal-group-title';
    groupTitle.style.color = data.colorDeep;
    groupTitle.textContent = data.title;
    group.appendChild(groupTitle);

    const row = document.createElement('div');
    row.className = 'mini-reveal-grid';

    data.photos.forEach((text, i) => {
      const card = document.createElement('div');
      card.className = 'mini-reveal-card';
      
      // Bắt buộc khung thẻ mở rộng chiều cao để không nuốt mất nút
      card.style.cssText = 'height: auto !important; min-height: fit-content !important; padding-bottom: 15px !important; overflow: visible !important; display: flex !important; flex-direction: column !important; align-items: center !important;';

      // 1. Khối chứa ảnh
      const photo = document.createElement('div');
      photo.className = 'mini-reveal-photo';
      photo.innerHTML = `<img src="${text}" alt="Ảnh ${i + 1}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">`;

      // 2. Nhãn "ảnh 1", "ảnh 2"...
      const label = document.createElement('p');
      label.className = 'mini-reveal-label';
      label.style.color = data.colorDeep;
      label.textContent = 'ảnh ' + (i + 1);

      // 3. Nút Chọn với Inline Style ép hiển thị 100% đúng vibe pastel
      const selectBtn = document.createElement('button');
      selectBtn.textContent = 'Chọn';
      selectBtn.style.cssText = `
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        margin-top: 8px !important;
        padding: 6px 20px !important;
        color: #ffffff !important;
        background: linear-gradient(135deg, #f3a6b8 0%, #c49aeb 100%) !important;
        border: none !important;
        border-radius: 20px !important;
        font-size: 13px !important;
        font-weight: 600 !important;
        cursor: pointer !important;
        box-shadow: 0 4px 10px rgba(224, 127, 154, 0.4) !important;
        z-index: 99 !important;
      `;

      // Xử lý sự kiện click nút Chọn -> Mở tab mới
      // Tìm đến sự kiện click của selectBtn trong index.js và sửa đoạn write:
selectBtn.onclick = (e) => {
  e.stopPropagation();
  const newWin = window.open('', '_blank');
  newWin.document.write(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Ảnh đã chọn</title>
      <style>
        body { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; margin: 0; font-family: sans-serif; background: #fbf7ff; }
        .box { background: #fff; padding: 24px; border-radius: 16px; text-align: center; box-shadow: 0 10px 25px rgba(0,0,0,0.08); max-width: 340px; width: 90%; }
        
        /* Khung chứa hình ảnh thật */
        .photo-container { width: 100%; height: 320px; border-radius: 12px; margin-bottom: 16px; overflow: hidden; background: #f5edf7; }
        .photo-container img { width: 100%; height: 100%; object-fit: cover; display: block; }
        
        .instruction { font-size: 15px; font-weight: 600; color: #4a3b6b; line-height: 1.4; margin: 0; }
      </style>
    </head>
    <body>
      <div class="box">
        <div class="photo-container">
          <img src="${text}" alt="Ảnh đã chọn">
        </div>
        <p class="instruction">📸 Chụp màn hình bức ảnh bạn đã chọn cho người yêu của bạn</p>
      </div>
    </body>
    </html>
  `);
  newWin.document.close();
};

      // Ghép đúng thứ tự vào card
      card.appendChild(photo);
      card.appendChild(label);
      card.appendChild(selectBtn);
      row.appendChild(card);

      const delay = 260 + gIdx * 420 + i * 140;
      setTimeout(() => card.classList.add('show'), delay);
    });

    group.appendChild(row);
    miniRevealGroups.appendChild(group);
  });
}

  openAllBtn.addEventListener('click', openGiftDetail);

  giftBackBtn.addEventListener('click', () => {
    giftDetailView.classList.add('hidden');
    giftGridView.classList.remove('hidden');
  });