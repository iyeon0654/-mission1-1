/* =========================================================
   이아연 포트폴리오 - app.js
   핵심 흐름: 사용자 이벤트 → 상태(state) 변경 → 화면(DOM) 업데이트

   [상태 목록] 기능마다 상태를 따로 두고, 각 상태는 자기 render 함수로만 화면에 반영함
   ┌─────────────────┬──────────────────────────────────────┬──────────────────────┐
   │ 상태            │ 책임 (무엇을 기억하나)                │ 화면을 그리는 함수    │
   ├─────────────────┼──────────────────────────────────────┼──────────────────────┤
   │ theme           │ 라이트 / 다크 테마                    │ renderTheme()        │
   │ isMenuOpen      │ 모바일 메뉴가 열려 있는지             │ renderMenu()         │
   │ projectsState   │ API 상태, 저장소 목록, 에러, 필터     │ renderProjects()     │
   │ formErrors      │ 입력칸별 에러 문구                    │ renderFieldError()   │
   │ isFormSent      │ 폼 제출에 성공했는지                  │ renderFormSuccess()  │
   └─────────────────┴──────────────────────────────────────┴──────────────────────┘
   → 상태를 기능별로 나눠 두면, 한 기능을 고쳐도 다른 기능의 상태와 화면에 영향을 주지 않음
   ========================================================= */

// ---------------------------------------------------------
// 0. 설정값 (README에도 같은 값을 적어 둠)
// ---------------------------------------------------------
const GITHUB_USERNAME = 'iyeon0654';
const NAV_SCROLL_THRESHOLD = 60;   // 이 값(px) 이상 스크롤하면 네비게이션 배경 변경
const SCROLL_TOP_THRESHOLD = 300;  // 이 값(px) 이상 스크롤하면 '맨 위로' 버튼 표시
const REVEAL_THRESHOLD = 0.2;      // 섹션이 20% 보이면 나타나는 애니메이션 실행
const THEME_STORAGE_KEY = 'theme'; // 로컬스토리지에 다크 모드 설정을 저장할 이름
const FETCH_TIMEOUT = 8000;        // GitHub API 응답을 기다리는 최대 시간 (8초)
const DEBUG = false;               // true로 바꾸면 상태가 바뀔 때마다 콘솔에 기록됨

// 상태 변경 추적용 로그: 어떤 동작(action)으로 상태가 어떻게 바뀌었는지 남김
const logState = (action, state) => {
  if (DEBUG) console.log(`[state] ${action}`, state);
};

// ---------------------------------------------------------
// 1. 자주 쓰는 요소 선택 (querySelector / querySelectorAll)
// ---------------------------------------------------------
const root = document.documentElement; // <html> 태그
const header = document.querySelector('.header');
const themeToggle = document.querySelector('.theme-toggle');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav__menu');
const firstMenuLink = document.querySelector('.nav__link');
const anchorLinks = document.querySelectorAll('a[href^="#"]'); // #으로 시작하는 링크 전부
const scrollTopBtn = document.querySelector('.scroll-top');
const sections = document.querySelectorAll('.section');
const projectsFilters = document.querySelector('.projects__filters');
const projectsStatus = document.querySelector('.projects__status');
const heroDesc = document.querySelector('.hero__desc');
const projectsGrid = document.querySelector('.projects__grid');
const contactForm = document.querySelector('.contact__form');
const formSuccess = document.querySelector('.form__success');

/* =========================================================
   2. 다크 모드
   클릭 → theme 상태 변경 → <html>에 .dark 클래스 토글 + data-theme 기록 + 버튼 아이콘 업데이트

   처음 테마를 정하는 우선순위
   ① 사용자가 직접 고른 값 (로컬스토리지에 저장된 값)
   ② 컴퓨터(시스템)의 다크 모드 설정 (prefers-color-scheme)
   ③ 둘 다 없으면 라이트 모드
   ========================================================= */
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

const getInitialTheme = () => {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme; // ①
  return systemDarkQuery.matches ? 'dark' : 'light';                     // ② ③
};

let theme = getInitialTheme(); // 상태

// 상태 → 화면
const renderTheme = () => {
  const isDark = theme === 'dark';

  // classList.toggle(클래스, 조건): 다크면 .dark 클래스를 붙이고, 아니면 뗌
  root.classList.toggle('dark', isDark);
  // 같은 상태를 data-theme 속성에도 기록 (CSS의 [data-theme="dark"] 변수 세트와 연결)
  root.setAttribute('data-theme', theme);

  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

// 이벤트 → 상태 변경 → 저장 → 화면
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_STORAGE_KEY, theme); // 직접 고른 값으로 저장 → 새로고침해도 유지
  logState('theme/toggle', { theme });
  renderTheme();
});

// 시스템 다크 모드 설정이 바뀌면 실시간으로 따라감
// (단, 사용자가 버튼으로 직접 고른 적이 있으면 그 선택이 우선이라 따라가지 않음)
systemDarkQuery.addEventListener('change', (event) => {
  if (localStorage.getItem(THEME_STORAGE_KEY)) return;
  theme = event.matches ? 'dark' : 'light';
  logState('theme/system-change', { theme });
  renderTheme();
});

renderTheme();

/* =========================================================
   3. 햄버거 메뉴 (모바일)
   클릭 → isMenuOpen 상태 변경 → .active 클래스 토글

   ※ 이벤트 등록 원칙
   - 항상 필요한 이벤트는 파일이 처음 실행될 때 한 번만 등록함
     (화면을 다시 그릴 때마다 등록하지 않음 → 같은 클릭에 함수가 여러 번 실행되는 중복 등록 방지)
   - 메뉴가 열려 있을 때만 필요한 이벤트(Esc 키, 바깥 클릭)는
     열 때 addEventListener로 등록하고, 닫을 때 removeEventListener로 해제함
   ========================================================= */
let isMenuOpen = false; // 상태

const renderMenu = () => {
  navMenu.classList.toggle('active', isMenuOpen);
  hamburger.textContent = isMenuOpen ? '✕' : '☰';
  hamburger.setAttribute('aria-expanded', String(isMenuOpen));
  hamburger.setAttribute('aria-label', isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
};

// 메뉴가 열려 있는 동안 Esc 키를 누르면 닫기 (닫은 뒤 포커스를 햄버거 버튼으로 돌려줌)
const handleMenuKeydown = (event) => {
  if (event.key === 'Escape') closeMenu({ returnFocus: true });
};

// 메뉴가 열려 있는 동안 메뉴 바깥을 클릭하면 닫기
const handleOutsideClick = (event) => {
  if (!event.target.closest('.nav')) closeMenu();
};

const openMenu = () => {
  isMenuOpen = true;
  logState('menu/open', { isMenuOpen });
  renderMenu();

  document.addEventListener('keydown', handleMenuKeydown);   // 열 때 등록
  document.addEventListener('click', handleOutsideClick);
  firstMenuLink.focus(); // 키보드 사용자가 바로 메뉴를 고를 수 있게 첫 링크로 포커스 이동
};

const closeMenu = ({ returnFocus = false } = {}) => {
  if (!isMenuOpen) return;

  isMenuOpen = false;
  logState('menu/close', { isMenuOpen });
  renderMenu();

  document.removeEventListener('keydown', handleMenuKeydown); // 닫을 때 해제
  document.removeEventListener('click', handleOutsideClick);
  if (returnFocus) hamburger.focus();
};

hamburger.addEventListener('click', () => {
  if (isMenuOpen) {
    closeMenu({ returnFocus: true });
  } else {
    openMenu();
  }
});

/* =========================================================
   4. 부드러운 스크롤
   메뉴(앵커 링크) 클릭 → 기본 '순간 이동'을 막고 → 부드럽게 이동
   ========================================================= */
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });

    // 키보드·스크린리더 사용자도 이동한 위치부터 읽을 수 있도록 포커스도 함께 옮김
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });

    // 모바일에서 메뉴를 눌렀으면 메뉴 닫기
    closeMenu();
  });
});

/* =========================================================
   5. 스크롤 이벤트
   - 60px 이상: 네비게이션 배경색 변경 (.scrolled)
   - 300px 이상: '맨 위로' 버튼 표시 (.show)
   ========================================================= */
const handleScroll = () => {
  const { scrollY } = window; // 구조분해 할당
  // 네비게이션 배경: 기준값 이상이면 클래스 추가(add), 아니면 제거(remove)
  if (scrollY >= NAV_SCROLL_THRESHOLD) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // 맨 위로 버튼: toggle(클래스 이름, 조건) → 조건이 참이면 붙이고, 거짓이면 뗌
  scrollTopBtn.classList.toggle('show', scrollY >= SCROLL_TOP_THRESHOLD);
};

window.addEventListener('scroll', handleScroll);
handleScroll(); // 새로고침했을 때 이미 아래에 있는 경우를 위해 한 번 실행

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================================
   6. 스크롤 애니메이션 (Intersection Observer)
   섹션이 화면에 20% 이상 보이면 .visible을 붙여 스르륵 나타나게
   ========================================================= */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('visible');
      observer.unobserve(target); // 한 번 나타나면 더 이상 지켜보지 않음
    });
  },
  { threshold: REVEAL_THRESHOLD }
);

sections.forEach((section) => {
  section.classList.add('reveal');
  revealObserver.observe(section);
});

/* =========================================================
   7. Projects - GitHub API 연동
   API 호출 → 상태(loading / success / empty / error) 변경 → 화면 렌더링
   ========================================================= */
const projectsState = {
  status: 'loading', // 'loading' | 'success' | 'empty' | 'error'
  repos: [],         // 화면에 보여 줄 저장소 목록 (fork 제외)
  errorDetail: '',   // 에러일 때 원인과 해결 방법 안내
  filter: '전체',    // 보너스: 지금 선택된 언어 필터
};

// 에러 종류별 안내 문구 (첫 줄 "프로젝트를 불러올 수 없습니다."는 공통, 아래 문구는 두 번째 줄)
const ERROR_MESSAGES = {
  RATE_LIMIT: (resetTime) =>
    `GitHub 요청 한도(시간당 60회)를 넘었어요. ${resetTime ? `${resetTime} 이후에` : '잠시 후'} 다시 시도해 주세요.`,
  TIMEOUT: () => '응답이 너무 늦어요. 인터넷 연결을 확인하고 다시 시도해 주세요.',
  NETWORK: () => '인터넷에 연결되어 있지 않거나 연결이 불안정해요. 연결을 확인한 뒤 다시 시도해 주세요.',
  NOT_FOUND: () => 'GitHub 사용자 정보를 찾을 수 없어요.',
  SERVER: () => 'GitHub 서버에 일시적인 문제가 있어요. 잠시 후 다시 시도해 주세요.',
  UNKNOWN: () => '알 수 없는 문제가 생겼어요. 잠시 후 다시 시도해 주세요.',
};

// 실패 원인(type)을 담은 에러 만들기
const createFetchError = (type, resetTime = '') => Object.assign(new Error(type), { type, resetTime });

// 정해진 시간 안에 응답이 없으면 요청을 취소하는 fetch (AbortController 사용)
const fetchWithTimeout = async (url, timeout) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer); // 응답이 왔든 실패했든 타이머 정리
  }
};

// 저장소 설명 등에 들어 있는 특수문자가 HTML로 해석되지 않도록 바꿔 줌
const escapeHTML = (text) =>
  String(text).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);

// 저장소 데이터 1개 → 카드 HTML 1개 (구조분해 할당 + 템플릿 리터럴)
// 카드 한 장을 만드는 일을 이 함수 하나에 모아 둠
// → 카드 모양을 바꿀 때 여기만 고치면 되고, renderProjects()는 '어떤 카드를 보여 줄지'만 결정함
const createProjectCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="project-card">
    <h3 class="project-card__title">${escapeHTML(name)}</h3>
    <p class="project-card__desc">${escapeHTML(description ?? '설명이 아직 없어요.')}</p>
    <div class="project-card__meta">
      <span>💻 ${escapeHTML(language ?? '기타')}</span>
      <span>⭐ ${stargazers_count}</span>
    </div>
    <a href="${escapeHTML(html_url)}" class="project-card__link" target="_blank" rel="noopener">
      GitHub에서 보기 →
    </a>
  </article>
`;

// 저장소의 언어 꺼내기 (언어 정보가 없으면 '기타')
const getLanguage = ({ language }) => language ?? '기타';

// 보너스: 언어별 필터 버튼 그리기
const renderFilters = () => {
  const { status, repos, filter } = projectsState;

  if (status !== 'success') {
    projectsFilters.innerHTML = '';
    return;
  }

  // Set으로 중복을 없앤 언어 목록 앞에 '전체'를 붙임
  const languages = ['전체', ...new Set(repos.map(getLanguage))];

  projectsFilters.innerHTML = languages
    .map((language) => {
      const isActive = language === filter;
      return `
        <button type="button" class="filter-btn ${isActive ? 'active' : ''}"
          data-language="${escapeHTML(language)}" aria-pressed="${isActive}">
          ${escapeHTML(language)}
        </button>
      `;
    })
    .join('');
};

// 상태 → 화면
const renderProjects = () => {
  const { status, repos, errorDetail, filter } = projectsState;

  projectsStatus.innerHTML = '';
  projectsGrid.innerHTML = '';

  if (status === 'loading') {
    projectsStatus.innerHTML = `
      <div class="spinner"></div>
      <p>로딩 중...</p>
    `;
  } else if (status === 'error') {
    projectsStatus.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      <p class="projects__error-detail">${errorDetail}</p>
      <button type="button" class="btn btn--outline retry-btn">다시 시도</button>
    `;
  } else if (status === 'empty') {
    projectsStatus.innerHTML = '<p>표시할 프로젝트가 없습니다.</p>';
  } else {
    // filter: 선택한 언어의 저장소만 남기기 ('전체'면 모두)
    const visibleRepos =
      filter === '전체' ? repos : repos.filter((repo) => getLanguage(repo) === filter);

    // map: 저장소 배열 → 카드 HTML 배열 → join으로 하나의 문자열로 합치기
    projectsGrid.innerHTML = visibleRepos.map(createProjectCard).join('');
  }

  renderFilters();
};

// API 호출 (fetch + async/await + try/catch)
const fetchProjects = async () => {
  projectsState.status = 'loading';
  projectsState.filter = '전체';
  logState('projects/loading', projectsState);
  renderProjects();

  try {
    if (!navigator.onLine) throw createFetchError('NETWORK'); // 오프라인이면 요청하지 않음

    const response = await fetchWithTimeout(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      FETCH_TIMEOUT
    );

    // 응답 코드별 분류
    if (response.status === 403 || response.status === 429) {
      // 인증 없이 호출하면 시간당 60회 제한 → 넘으면 403. 한도가 풀리는 시각을 헤더에서 읽음
      const resetSeconds = Number(response.headers.get('X-RateLimit-Reset'));
      const resetTime = resetSeconds
        ? new Date(resetSeconds * 1000).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
        : '';
      throw createFetchError('RATE_LIMIT', resetTime);
    }
    if (response.status === 404) throw createFetchError('NOT_FOUND');
    if (response.status >= 500) throw createFetchError('SERVER');
    if (!response.ok) throw createFetchError('UNKNOWN');

    const data = await response.json();
    const repos = data.filter((repo) => !repo.fork); // filter: 다른 사람 저장소를 복사(fork)한 것은 제외

    projectsState.repos = repos;
    projectsState.status = repos.length > 0 ? 'success' : 'empty';
  } catch (error) {
    // fetch 자체가 실패한 경우: AbortError = 시간 초과, TypeError = 네트워크 문제
    let { type } = error;
    if (!type) {
      if (error.name === 'AbortError') type = 'TIMEOUT';
      else if (error.name === 'TypeError') type = 'NETWORK';
      else type = 'UNKNOWN';
    }

    console.error(`프로젝트 불러오기 실패 (${type}):`, error);
    projectsState.status = 'error';
    projectsState.errorDetail = ERROR_MESSAGES[type](error.resetTime);
  }

  logState(`projects/${projectsState.status}`, projectsState);
  renderProjects();
};

// '다시 시도' 버튼은 나중에 생기므로, 바깥 상자에 이벤트를 걸어 둠 (이벤트 위임)
projectsStatus.addEventListener('click', (event) => {
  if (event.target.closest('.retry-btn')) fetchProjects();
});

// 보너스: 필터 버튼 클릭 → filter 상태 변경 → 프로젝트 목록 다시 그리기 (이벤트 위임)
projectsFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;

  projectsState.filter = button.dataset.language;
  logState('projects/filter', { filter: projectsState.filter });
  renderProjects();
});

fetchProjects();

/* =========================================================
   8. Contact 폼 유효성 검사
   입력 → 에러 상태 변경 → 에러 메시지 표시/숨김
   ========================================================= */

// 칸마다 검사 규칙: 문제가 있으면 에러 문구, 없으면 빈 문자열('')
const validators = {
  name: (value) => (value.trim() ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value.trim()) return '이메일을 입력해 주세요.';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // 글자@글자.글자 형식
    return emailPattern.test(value.trim()) ? '' : '올바른 이메일 형식이 아니에요. (예: name@email.com)';
  },
  message: (value) => (value.trim() ? '' : '메시지를 입력해 주세요.'),
};

const formErrors = { name: '', email: '', message: '' }; // 상태: 칸별 에러 문구
let isFormSent = false;                                    // 상태: 제출 성공 여부

// 상태 → 화면 (에러: 빨간 테두리 + 빨간 문구 / 접근성: aria-invalid로 스크린리더에도 알림)
const renderFieldError = (fieldName) => {
  const input = contactForm.elements[fieldName];
  const errorEl = document.querySelector(`#${fieldName}-error`);
  const message = formErrors[fieldName];

  errorEl.textContent = message;
  input.classList.toggle('invalid', Boolean(message));
  input.setAttribute('aria-invalid', String(Boolean(message)));
};

// 상태 → 화면 (성공: 초록 테두리 상자 + 체크 표시)
const renderFormSuccess = () => {
  formSuccess.textContent = isFormSent ? '메시지가 전송되었습니다. 감사합니다! 😊' : '';
};

// 한 칸 검사하기 → 통과하면 true
const validateField = (fieldName) => {
  const { value } = contactForm.elements[fieldName];
  formErrors[fieldName] = validators[fieldName](value);
  renderFieldError(fieldName);
  return formErrors[fieldName] === '';
};

// 글자를 입력할 때마다 그 칸만 검사
contactForm.addEventListener('input', (event) => {
  const { name } = event.target;
  if (!(name in validators)) return;

  isFormSent = false;
  renderFormSuccess();
  validateField(name);
});

// 제출할 때 전체 검사
contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지가 새로고침되는 기본 동작 막기

  const results = Object.keys(validators).map(validateField);
  const isValid = results.every(Boolean);

  isFormSent = isValid;
  logState('form/submit', { formErrors, isFormSent });
  renderFormSuccess();

  if (isValid) {
    contactForm.reset();
  } else {
    // 첫 번째로 잘못된 칸으로 포커스를 옮겨 바로 고칠 수 있게 함
    const firstInvalid = Object.keys(formErrors).find((key) => formErrors[key]);
    contactForm.elements[firstInvalid].focus();
  }
});

/* =========================================================
   9. 보너스: Hero 타이핑 효과
   한 글자씩 보여 줄 글자 수(index) 상태 → 글자 수만큼 화면에 표시
   ========================================================= */
const TYPING_SPEED = 80;  // 한 글자가 나타나는 간격 (밀리초, 1000 = 1초)
const TYPING_DELAY = 400; // 페이지가 열리고 타이핑을 시작하기까지 기다리는 시간

const startTyping = () => {
  // 움직임 줄이기 설정을 켠 사용자에게는 글자를 그대로 보여 줌
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const chars = Array.from(heroDesc.textContent.trim()); // 문장을 글자 하나하나로 나누기
  let index = 0; // 상태: 지금까지 보여 준 글자 수

  heroDesc.textContent = '';
  heroDesc.classList.add('typing-cursor'); // 깜빡이는 커서 표시

  const typeNext = () => {
    index += 1;
    heroDesc.textContent = chars.slice(0, index).join('');
    if (index < chars.length) setTimeout(typeNext, TYPING_SPEED);
  };

  setTimeout(typeNext, TYPING_DELAY);
};

startTyping();
