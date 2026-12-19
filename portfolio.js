const projects = [
  {
    title: 'IMAGO', category: '粒子动画', time: '00:15',
    role: '代码、粒子轨迹与蓝蝶羽化',
    description: '一行代码散成光点，交织成茧。蓝蝶展开双翼，翅面上的粒子随振翅散开。',
    poster: 'imago.jpg', video: 'imago.mp4'
  },
  {
    title: 'IRIS · 科幻机械核心', category: '机械概念动画', time: '00:15',
    poster: 'iris.jpg', video: 'iris.mp4',
    role: '红色外壳与多层环形组件的爆炸视图',
    description: '红色外壳向四周展开，金属环沿中心轴依次分离，露出内部叶轮。环形灯带与细密刻度勾勒出各层组件的边界。',
    frames: [['mechanical-core.png', '机械核心爆炸视图原图']]
  },
  {
    title: '《归途》', category: 'UE 科幻短片 · 节选', time: '03:11',
    poster: 'homeward-excerpt.jpg', video: 'homeward-excerpt.mp4',
    role: 'Unreal Engine 场景布光与分镜设计',
    description: 'Homeward Journey。本页展示毕业短片《归途》的 3 分 11 秒节选。我在 Unreal Engine 中进行场景布光与分镜设计。沙漠里的头盔特写用暖光勾出人物轮廓，新闻镜头则用冷色画面和新闻字幕交代战场信息。',
    frames: [
      [
        "homeward.png",
        "沙漠角色特写"
      ],
      [
        "news.png",
        "战场新闻画面"
      ],
      [
        "cave.png",
        "洞穴特写"
      ],
      [
        "opening.png",
        "片头设计"
      ]
    ]
  },
  {
    title: '飞天', category: 'AI 叙事短片', time: '10:47',
    role: '沙漠环境镜头、祖孙对话与情绪特写',
    description: '沙丘上，孩子举起手里的物件，身影落在一片金色的逆光中。镜头转到祖孙身边，孩子看向老人，两人的视线和表情成了画面的中心。',
    frames: [
      [
        "feitian.png",
        "沙漠逆光剪影"
      ],
      [
        "family.png",
        "祖孙互动"
      ],
      [
        "dialogue.png",
        "人物对话"
      ],
      [
        "emotion.png",
        "情绪特写"
      ]
    ]
  },
  {
    title: '国漫动画片段', category: '奇幻动画', time: '00:56',
    poster: 'fantasy.png', video: 'fantasy-preview.mp4',
    role: '人物、巨龙与能量特效镜头',
    description: '画面从人物背后的远景切到巨龙迎面而来的镜头，再用爆发的紫色光束照亮整个空间。',
    frames: [
      [
        "portrait.png",
        "人物特写"
      ],
      [
        "fantasy.png",
        "场景全景"
      ],
      [
        "dragon.png",
        "巨龙出场"
      ],
      [
        "duo.png",
        "双人镜头"
      ],
      [
        "magic.png",
        "能量特效"
      ],
      [
        "moon.png",
        "月下角色特写"
      ]
    ]
  },
  {
    title: '小丑怪', category: 'IP 角色设计', role: '角色造型与六种表情设定',
    description: '我保留了圆润的身体、粉色小帽和腮红，通过眉眼、嘴形和手势的变化，表现愤怒、哭泣、惊讶、狡黠、大笑和委屈。',
    frames: [
      [
        "character.png",
        "六种表情设定"
      ]
    ]
  },
  {
    title: '服装版型拆分工具', category: '软件项目', role: '裁片识别、尺码核对与分组导出',
    description: '在工作台导入 SVG、PLT 或 HPGL 版型文件，检查自动识别的尺码和裁切点。选中分组有误的裁片即可重新指定尺码，核对后可导出 PSD、PLT 或 SVG。PSD 和 SVG 支持按需添加二维码。',
    frames: [['pattern-workspace.png', '演示版型的裁片选择与尺码调整'], ['pattern-case.png', '分组与导出设置']]
  }
];

const select = selector => document.querySelector(selector);

const dialog = select('dialog');
let activeProject = 0;


function stopPreview() {
  const player = dialog.querySelector('video');
  if (!player) return;
  player.pause();
  player.removeAttribute('src');
  player.load();
  player.remove();
}

function showProject(project) {
  stopPreview();
  select('#kind').textContent = project.category;
  select('#title').textContent = project.title;
  select('#description').textContent = project.description;
  select('#stills').replaceChildren();
  for (const [file, caption] of project.frames ?? []) {
    const link = document.createElement('a');
    link.href = 'assets/' + file;
    link.innerHTML = '<img alt="' + caption + '" src="' + link.href + '"><span>' + caption + ' ↗</span>';
    select('#stills').append(link);
  }
  activeProject = projects.indexOf(project);
  if (!dialog.open) dialog.showModal();
  syncPlayback();
  dialog.scrollTop = 0;
  if (project.video) {
    const player = document.createElement('video');
    player.controls = true;
    player.playsInline = true;
    player.setAttribute('aria-label', project.title);
    player.poster = 'assets/' + project.poster;
    player.src = 'assets/' + project.video;
    select('#stills').prepend(player);
    player.play().catch(() => {
      // Keep native controls available if autoplay requires another tap.
    });
  }
}

for (const project of projects) {
  const card = document.createElement('button');
  if (project.video) {
    card.classList.add('movie-card');
    card.setAttribute('aria-label', '播放 ' + project.title + '，' + project.time);
  }
  const cover = project.poster ?? project.frames[0][0];
  card.innerHTML = `<div class="cover"><img alt="" loading="lazy" decoding="async" src="assets/${cover}"></div>
    <small>${project.category} ${project.time || ''}</small><strong>${project.title} ↗</strong>
    <span>${project.role}</span>`;
  card.onclick = () => showProject(project);
  select('.grid').append(card);
}

select('#close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
};
const video = select('.backdrop video');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const connection = navigator.connection;
let backgroundReady = false;
let heroVisible = false;

new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  syncPlayback();
}, {threshold: 0.15}).observe(select('.hero'));

window.addEventListener('load', () => {
  setTimeout(() => {
    backgroundReady = true;
    syncPlayback();
  }, 1500);
}, {once:true});
connection?.addEventListener('change', syncPlayback);

function syncPlayback() {
  const slowConnection = connection?.saveData ||
    ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
  if (!backgroundReady || !heroVisible || slowConnection ||
      document.hidden || reduced.matches || dialog.open) {
    video.pause();
    return;
  }
  if (!video.hasAttribute('src')) video.src = video.dataset.src;
  video.muted = true;
  video.play().catch(() => {
    // Some mobile browsers require a gesture before inline playback.
    if (video.paused) document.addEventListener('pointerdown', syncPlayback, {once:true});
  });
}

document.addEventListener('visibilitychange', syncPlayback);
document.addEventListener('WeixinJSBridgeReady', syncPlayback);
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  stopPreview();
  syncPlayback();
});
reduced.addEventListener('change', syncPlayback);
syncPlayback();

const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('visible');
    reveal.unobserve(entry.target);
  }
}, {rootMargin:'0px 0px -4%'});
for (const card of document.querySelectorAll('.grid button, #about')) {
  reveal.observe(card);
  card.onfocusin = () => card.classList.add('visible');
  card.onpointermove = event => {
    if (event.pointerType !== 'mouse' || reduced.matches) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--x', (event.clientX - rect.left) + 'px');
    card.style.setProperty('--y', (event.clientY - rect.top) + 'px');
  };
}

function stepProject(direction) {
  const index = (activeProject + direction + projects.length) % projects.length;
  showProject(projects[index]);
  if (!reduced.matches) {
    for (const node of dialog.querySelectorAll('h2, p, #stills')) {
      node.getAnimations().forEach(animation => animation.cancel());
      node.animate([
        {opacity:0, transform:'translateX(' + direction * 34 + 'px)'},
        {opacity:1, transform:'translateX(0)'}
      ], {duration:360, easing:'cubic-bezier(.2,.7,.2,1)'});
    }
  }
}

select('#previous').onclick = () => stepProject(-1);
select('#next').onclick = () => stepProject(1);
document.addEventListener('keydown', event => {
  if (!dialog.open || event.target.matches('video')) return;
  if (event.key === 'ArrowLeft') stepProject(-1);
  if (event.key === 'ArrowRight') stepProject(1);
});

let origin;
dialog.addEventListener('touchstart', event => {
  origin = !event.target.matches('video') && event.touches.length === 1 ? event.touches[0] : null;
}, {passive:true});
dialog.addEventListener('touchend', event => {
  if (!origin) return;
  const dx = event.changedTouches[0].clientX - origin.clientX;
  const dy = event.changedTouches[0].clientY - origin.clientY;
  origin = null;
  if (Math.abs(dx) > Math.max(56, Math.abs(dy) * 1.5)) stepProject(dx < 0 ? 1 : -1);
}, {passive:true});
