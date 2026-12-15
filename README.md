# 이아연 포트폴리오 - 나를 소개하는 웹페이지

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

## 목차

1. [배포 URL](#배포-url)
2. [스크린샷](#스크린샷)
3. [사용 기술](#사용-기술)
4. [폴더 구조와 파일 역할](#폴더-구조와-파일-역할)
5. [주요 기능](#주요-기능)
6. [반응형 설계](#반응형-설계)
7. [기능별 동작 조건](#기능별-동작-조건)
8. [상태와 렌더링 흐름](#상태와-렌더링-흐름)
9. [GitHub API 상태별 화면](#github-api-상태별-화면)
10. [폼 검증 결과별 화면](#폼-검증-결과별-화면)
11. [Flexbox와 Grid 사용 위치](#flexbox와-grid-사용-위치)
12. [CSS 변수 설계](#css-변수-설계)
13. [접근성](#접근성)
14. [성능과 최적화](#성능과-최적화)
15. [미션 체크리스트](#미션-체크리스트)
16. [참고](#참고)
17. [공부 노트](#공부-노트) 📚 이 프로젝트에서 배운 내용 정리

## 배포 URL

https://iyeon0654.github.io/-mission1-1/

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱](images/screenshots/desktop.png) | ![모바일](images/screenshots/mobile.png) | ![다크 모드](images/screenshots/dark.png) |

> 상태별 화면(로딩/에러/빈 상태, 폼 에러/성공)은 [GitHub API 상태별 화면](#github-api-상태별-화면)과 [폼 검증 결과별 화면](#폼-검증-결과별-화면)에 있습니다.

## 사용 기술

- HTML5 (시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, animation)
- JavaScript ES6+ (const/let, 화살표 함수, 템플릿 리터럴, 구조분해 할당, map/filter/forEach, fetch, async/await)
- GitHub REST API, GitHub Pages
- 개발 환경: VS Code + Live Server

## 폴더 구조와 파일 역할

```
├── index.html          메인 페이지
├── css/
│   └── styles.css      스타일시트
├── js/
│   └── app.js          JavaScript
├── images/             이미지 파일 (프로필, 스크린샷)
└── README.md
```

| 파일 | 한 줄 역할 |
|---|---|
| `index.html` | 페이지의 **뼈대**. 시맨틱 태그로 6개 섹션 구조를 잡고 CSS·JS를 연결 |
| `css/styles.css` | 페이지의 **옷**. CSS 변수, 레이아웃(Flexbox/Grid), 반응형, 다크 모드, 애니메이션 |
| `js/app.js` | 페이지의 **움직임**. 이벤트 → 상태 변경 → 화면 업데이트 (테마, 메뉴, API, 폼) |
| `images/` | 프로필 그림(`profile.svg`)과 README용 스크린샷 |

> 파일 이름은 과제 평가 기준에 맞춰 스타일시트는 `css/styles.css`, JavaScript는 `js/app.js`로 통일했습니다.
> `index.html`에서 `<link rel="stylesheet" href="css/styles.css">`, `<script src="js/app.js" defer></script>`로 연결합니다.

## 주요 기능

| 기능 | 설명 |
|---|---|
| 반응형 레이아웃 | 모바일 퍼스트, 브레이크포인트 480px / **768px(태블릿)** / **1024px(데스크톱)** / 1920px |
| 햄버거 메뉴 | 768px 미만에서 메뉴를 숨기고 햄버거 버튼으로 열고 닫기 (`classList.toggle('active')`), Esc 키·바깥 클릭으로 닫기 |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 부드럽게 이동 (포커스도 함께 이동) |
| 스크롤 탑 버튼 | 300px 이상 스크롤하면 나타나고, 클릭 시 맨 위로 이동 |
| 네비게이션 스타일 변경 | 60px 이상 스크롤하면 네비게이션 배경색 변경 |
| 다크 모드 | 토글 버튼으로 전환 (`classList.toggle('dark')` + `data-theme`), 로컬스토리지에 저장되어 새로고침 후에도 유지 |
| 스크롤 애니메이션 | Intersection Observer로 섹션이 20% 보일 때 나타나는 효과 |
| GitHub 프로젝트 | GitHub API로 저장소 목록을 불러와 카드로 렌더링 (fork 저장소 제외), 8초 시간 초과와 에러 원인별 안내 |
| 폼 유효성 검사 | 빈 값 / 이메일 형식 검사, 입력칸 아래 에러 메시지, 제출 시 성공 메시지 상자 |
| 접근성 | 본문 바로가기, 키보드 포커스 표시, `aria-*` 속성, 움직임 줄이기 설정 존중 |
| 언어별 필터 (보너스) | 저장소 언어로 필터 버튼을 자동 생성, 클릭하면 해당 언어 프로젝트만 표시 (`array.filter()`) |
| 타이핑 효과 (보너스) | Hero 소개 문장이 타자기처럼 한 글자씩 나타남 |
| 시스템 다크 모드 감지 (보너스) | 처음 방문 시 `prefers-color-scheme`으로 시스템 설정을 따라가고, 설정이 바뀌면 실시간 반영 |

## 반응형 설계

**viewport 설정**

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

휴대폰 브라우저는 이 설정이 없으면 페이지를 데스크톱 폭(약 980px)으로 그린 뒤 작게 축소해서 보여 줍니다. 이 한 줄로 **실제 화면 폭 그대로** 그리게 해서, 아래 미디어 쿼리가 진짜 기기 폭을 기준으로 동작합니다.

**브레이크포인트별 목적** (모바일 퍼스트: 기본 스타일이 가장 작은 화면, `min-width`로 덧씌움)

| 화면 폭 | 대상 | 목적과 바뀌는 것 |
|---|---|---|
| 480px 미만 (기본) | 작은 휴대폰 | 햄버거 메뉴, About 세로 배치, 카드 1열, 제목 36px |
| **480px 이상** | 큰 휴대폰 | 공간이 조금 넓어진 만큼 Hero 제목만 42px로 키움 |
| **768px 이상** | 태블릿 | 메뉴를 항상 표시하고 햄버거 숨김, About 그림·글 가로 배치, 제목 48px, 카드 2열 |
| **1024px 이상** | 데스크톱 | Hero·섹션 여백 확대, 제목 56px, 카드 3열 |
| **1920px 이상** | 대형 모니터 | 내용 최대 폭 1000px → 1200px, 제목 64px (넓은 화면에 빈 공간이 너무 남지 않게) |

> 카드 열 개수는 미디어 쿼리가 아니라 Grid의 `repeat(auto-fit, minmax(260px, 300px))`가 화면 폭에 맞춰 **자동으로** 정합니다.

**스타일이 적용되는 순서** (CSS는 아래에 적힌 규칙이 위의 규칙을 덮어씀)

```
기본 스타일 (모든 화면)
  └─ 480px 이상이면 덧씌움
       └─ 768px 이상이면 또 덧씌움
            └─ 1024px 이상이면 또 덧씌움
                 └─ 1920px 이상이면 또 덧씌움
```

예를 들어 Hero 제목은 기본 36px → 480px 이상 42px → 768px 이상 48px → 1024px 이상 56px → 1920px 이상 64px로, 화면이 커질수록 **아래 규칙이 위 규칙을 차례로 덮어씁니다.**

**모바일 퍼스트를 선택한 이유**

- 휴대폰은 화면이 작고 네트워크와 성능이 약한 경우가 많아서, **가장 불리한 환경을 기본으로** 설계했습니다.
- `styles.css`의 CSS 선언 316개 중 **298개가 기본 스타일**이고, 미디어 쿼리 안의 **18개**(480px 1개, 768px 12개, 1024px 3개, 1920px 2개)는 **480px 미만 휴대폰에서는 적용되지 않습니다.** 반대로 데스크톱을 기본으로 만들었다면 휴대폰이 큰 화면용 스타일을 먼저 적용한 뒤 `max-width` 규칙으로 다시 덮어써야 합니다.
- 작은 화면에서는 꼭 필요한 내용만 넣을 수 있어서, 무엇이 중요한지부터 정하게 됩니다.
- 느린 모바일 조건에서 첫 화면이 약 **0.62초** 만에 표시됐습니다. 측정 조건은 [성능과 최적화](#성능과-최적화)에 있습니다.

## 기능별 동작 조건

| 기능 | 동작 조건 (임계값) | 화면 변화 |
|---|---|---|
| 햄버거 메뉴 | 화면 폭 **768px 미만**에서 ☰ 클릭 | `.active`로 메뉴 펼침, 첫 메뉴로 포커스 이동. **Esc**, 메뉴 바깥 클릭, 메뉴 링크 클릭 시 닫힘 |
| 부드러운 스크롤 | `#`으로 시작하는 링크 클릭 | 해당 섹션으로 부드럽게 이동 |
| 네비게이션 배경 변경 | 스크롤 **60px 이상** | `.scrolled` 추가 (60px 미만이면 제거) |
| 스크롤 탑 버튼 | 스크롤 **300px 이상** | `.show`로 버튼 표시, 클릭 시 맨 위로 |
| 스크롤 애니메이션 | 섹션이 화면에 **20%(threshold 0.2) 이상** 보임 | `.visible`로 서서히 나타남 (한 번만) |
| 다크 모드 | 🌙 클릭, 또는 시스템 설정 변경 (직접 고른 적이 없을 때) | `<html>`에 `.dark` + `data-theme` |
| 타이핑 효과 | 페이지가 열리고 **0.4초** 뒤 시작 | **80ms**마다 한 글자씩 |
| GitHub API 요청 | 페이지가 열릴 때, 다시 시도 클릭 | **8초** 안에 응답이 없으면 시간 초과 처리 |
| 폼 검사 | 입력할 때마다 (그 칸만), 제출할 때 (전체) | 에러 문구 / 성공 상자 |
| 움직임 줄이기 | 시스템의 `prefers-reduced-motion: reduce` | 스크롤 애니메이션, 타이핑 효과 끔 |

### 기능별 코드 위치

`app.js`는 기능별로 번호가 붙은 구역(주석 `2. 다크 모드`, `3. 햄버거 메뉴` …)으로 나뉘어 있습니다.

| 기능 | `js/app.js` | `css/styles.css` |
|---|---|---|
| 다크 모드 | **2번** `renderTheme()`, `systemDarkQuery` change 이벤트 | `:root`, `.dark, [data-theme="dark"]` |
| 햄버거 메뉴 | **3번** `renderMenu()`, `openMenu()`, `closeMenu()`, `handleMenuKeydown()`, `handleOutsideClick()` | `.nav__menu`, `.nav__menu.active`, `@media (min-width: 768px)` |
| 부드러운 스크롤 | **4번** `anchorLinks.forEach(...)` | `section[id]`의 `scroll-margin-top` |
| 네비게이션 배경 변경 | **5번** `handleScroll()` | `.header.scrolled` |
| 스크롤 탑 버튼 | **5번** `handleScroll()`, `scrollTopBtn` 클릭 | `.scroll-top`, `.scroll-top.show` |
| 스크롤 애니메이션 | **6번** `revealObserver` | `.reveal`, `.reveal.visible` |
| GitHub 프로젝트 | **7번** `fetchProjects()`, `fetchWithTimeout()`, `renderProjects()`, `createProjectCard()` | `.projects__grid`, `.project-card`, `.spinner` |
| 언어별 필터 | **7번** `renderFilters()`, `projectsFilters` 클릭 | `.filter-btn`, `.filter-btn.active` |
| 폼 유효성 검사 | **8번** `validators`, `validateField()`, `renderFieldError()`, `renderFormSuccess()` | `.form__error`, `.form__success`, `.invalid` |
| 타이핑 효과 | **9번** `startTyping()` | `.typing-cursor::after` |

## 상태와 렌더링 흐름

모든 기능은 **사용자 이벤트 → 상태 변경 → render 함수가 상태를 보고 화면 업데이트** 순서로 동작합니다.

| 이벤트 | 상태 | render 함수 | 화면 변화 |
|---|---|---|---|
| 🌙 클릭 / 시스템 테마 변경 | `theme` | `renderTheme()` | `.dark` 토글, 전체 색, 버튼 아이콘 |
| ☰ 클릭 / Esc / 바깥 클릭 | `isMenuOpen` | `renderMenu()` | 메뉴 열기·닫기, ☰/✕, `aria-expanded` |
| API 요청 / 다시 시도 | `projectsState.status` | `renderProjects()` | 로딩 / 카드 / 빈 상태 / 에러 |
| 필터 버튼 클릭 | `projectsState.filter` | `renderProjects()` | 보이는 카드, 선택된 버튼 |
| 폼 입력 | `formErrors` | `renderFieldError()` | 에러 문구, 빨간 테두리, `aria-invalid` |
| 폼 제출 | `isFormSent` | `renderFormSuccess()` | 초록 성공 상자 |

### 상태별 책임

상태를 하나의 큰 객체로 합치지 않고 **기능별로 나눠** 두었습니다. 한 기능을 고쳐도 다른 기능의 상태와 화면에 영향을 주지 않고, 각 render 함수가 자기 상태만 보면 되므로 짧고 이해하기 쉽습니다.

| 상태 | 책임 |
|---|---|
| `theme` | 지금 테마가 라이트인지 다크인지 |
| `isMenuOpen` | 모바일 메뉴가 열려 있는지 |
| `projectsState` | API 진행 상태(`status`), 저장소 목록(`repos`), 에러 안내(`errorDetail`), 선택된 필터(`filter`)처럼 **Projects 섹션에 필요한 값을 한 객체에** 모음 |
| `formErrors` | 입력칸별 에러 문구 (`name`, `email`, `message`) |
| `isFormSent` | 폼 제출에 성공했는지 |

**상태 변경 추적**: `js/app.js` 맨 위의 `DEBUG`를 `true`로 바꾸면 상태가 바뀔 때마다 콘솔에 동작 이름과 값이 기록됩니다. 예: `[state] theme/toggle {theme: 'dark'}`, `[state] menu/open`, `[state] projects/success`, `[state] projects/filter`, `[state] form/submit`. 평소에는 `false`라 콘솔이 깨끗합니다.

### 상태 변경 전후 예시

필터 버튼 **Python**을 눌렀을 때 상태와 화면이 이렇게 바뀝니다.

| | 상태 (`projectsState`) | 화면 |
|---|---|---|
| 클릭 전 | `{ status: 'success', filter: '전체', repos: [4개] }` | 카드 4장, `전체` 버튼 선택됨 |
| 클릭 | `projectsState.filter = 'Python'` | (아직 그대로) |
| `renderProjects()` 후 | `{ status: 'success', filter: 'Python', repos: [4개] }` | Python 카드 1장, `Python` 버튼 선택됨 |

상태(`filter`)만 바꿨고, 화면은 `renderProjects()`가 **바뀐 상태를 보고 다시 그렸습니다.** `repos`(원래 목록)는 그대로 두고 보여 줄 때만 거르기 때문에, 다시 `전체`를 누르면 API를 다시 부르지 않고도 4장이 돌아옵니다.

**다시 그리기(리렌더) 제어**

- 상태가 바뀐 **그 기능의 render 함수만** 다시 실행합니다. 필터를 눌러도 `renderTheme()`이나 `renderMenu()`는 실행되지 않아서 다른 영역은 건드리지 않습니다.
- 바뀔 게 없으면 그리지 않습니다. `closeMenu()`는 메뉴가 이미 닫혀 있으면(`if (!isMenuOpen) return;`) 상태도 화면도 건드리지 않고 바로 끝납니다.
- 폼은 **입력한 칸 하나만** 다시 그리고(`renderFieldError(name)`), 제출할 때만 모든 칸을 다시 그립니다.

### 다크 모드 전환 방식

테마는 **`classList.toggle`로 클래스를 붙였다 떼는 방식**으로 전환합니다.

```js
// js/app.js
const renderTheme = () => {
  const isDark = theme === 'dark';
  root.classList.toggle('dark', isDark);   // 다크면 <html class="dark">, 아니면 클래스 제거
  root.setAttribute('data-theme', theme);  // 같은 상태를 data-theme 속성에도 기록
  themeToggle.textContent = isDark ? '☀️' : '🌙';
};
```

```css
/* css/styles.css */
.dark,
[data-theme="dark"] {
  --color-bg: #17131f;
  --color-text: #ece6f5;
  /* ... */
}
```

- 🌙 버튼 클릭 → `theme` 상태 변경 → `renderTheme()`가 `<html>`에 `.dark` 클래스를 **토글**
- CSS는 `.dark`(또는 `[data-theme="dark"]`)일 때 **CSS 변수 값만 다크용으로 바꿔 끼움** → 모든 요소가 `var(--color-...)`로 색을 쓰므로 페이지 전체 색이 한 번에 바뀜
- `classList.toggle(클래스, 조건)`은 조건이 참이면 붙이고 거짓이면 떼므로, 상태(`isDark`)와 화면이 항상 일치함
- 햄버거 메뉴(`.active`), 스크롤 탑 버튼(`.show`)과 **같은 패턴**(상태 → 클래스 토글 → CSS가 모양 결정)으로 통일

**처음 테마를 정하는 우선순위**

1. 사용자가 🌙/☀️ 버튼으로 **직접 고른 값** (로컬스토리지 `theme`)
2. 직접 고른 적이 없으면 **컴퓨터(시스템)의 다크 모드 설정** (`prefers-color-scheme`)
3. 둘 다 없으면 **라이트 모드**

직접 고른 적이 없는 동안에는 시스템 설정이 바뀌면 `matchMedia`의 `change` 이벤트로 **실시간 반영**합니다. 한 번이라도 버튼으로 고르면 그 선택이 우선이라 시스템 변경을 따라가지 않습니다.

### addEventListener를 쓰는 이유

HTML에 `onclick="..."` 속성을 쓰지 않고, 모든 이벤트를 `js/app.js`에서 `addEventListener`로 연결했습니다.

| | `onclick` (HTML 속성 / 프로퍼티) | `addEventListener` |
|---|---|---|
| 코드 위치 | HTML 안에 JS가 섞임 | JS 파일에서만 관리 → **구조(HTML)와 동작(JS) 분리** |
| 여러 기능 연결 | `요소.onclick = 함수`는 **하나만** 저장, 다시 대입하면 **이전 기능을 덮어써서 사라짐** | 같은 이벤트에 여러 함수를 등록해도 **서로 지우지 않음** |
| 같은 함수 중복 등록 | 해당 없음 | **같은 함수(같은 참조)를 두 번 등록해도 한 번만 등록됨** |
| 해제 | `null`을 대입해 전부 제거 | `removeEventListener`로 **원하는 것만** 해제, `{ once: true }`로 한 번만 실행 |
| 유지보수 | 기능을 추가하다 기존 기능이 사라지는 버그가 생기기 쉬움 | 기능 추가·제거가 독립적이라 **수정이 안전함** |

**중복 등록 방지 (이 프로젝트에서 한 것)**

- 화살표 함수처럼 **이름 없는 함수**는 등록할 때마다 새 함수가 되어, 같은 코드를 여러 번 실행하면 클릭 한 번에 함수가 여러 번 실행될 수 있습니다.
- 그래서 항상 필요한 `addEventListener`는 `app.js`가 처음 실행될 때 **한 번만** 등록하고, `renderProjects()`처럼 화면을 다시 그리는 함수 안에서는 **절대 등록하지 않았습니다.**
- 필터 버튼과 다시 시도 버튼은 화면을 다시 그릴 때마다 새로 만들어지므로, 버튼마다 이벤트를 붙이지 않고 **항상 있는 바깥 상자에 한 번만 등록하는 이벤트 위임**을 사용했습니다. 버튼이 몇 번 다시 그려져도 이벤트는 하나뿐이라 중복 실행이 생기지 않습니다.

```js
// 바깥 상자(.projects__filters)에 한 번만 등록 → 안의 버튼이 새로 생겨도 그대로 동작
projectsFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  projectsState.filter = button.dataset.language;
  renderProjects();
});
```

**removeEventListener 활용 (리스너의 수명 관리)**

Esc 키와 메뉴 바깥 클릭은 **메뉴가 열려 있을 때만** 필요합니다. 그래서 메뉴를 열 때 등록하고, 닫을 때 해제해서 메뉴가 닫혀 있는 동안에는 쓸데없이 키 입력과 클릭을 감시하지 않게 했습니다. 해제하려면 등록할 때와 **같은 함수**를 넘겨야 하므로, 화살표 함수를 그 자리에서 만들지 않고 `handleMenuKeydown`처럼 **이름 붙인 함수**로 만들어 두었습니다.

```js
const handleMenuKeydown = (event) => {
  if (event.key === 'Escape') closeMenu({ returnFocus: true });
};

const openMenu = () => {
  // ...
  document.addEventListener('keydown', handleMenuKeydown);     // 열 때 등록
  document.addEventListener('click', handleOutsideClick);
};

const closeMenu = () => {
  // ...
  document.removeEventListener('keydown', handleMenuKeydown);  // 닫을 때 해제
  document.removeEventListener('click', handleOutsideClick);
};
```

## GitHub API 상태별 화면

| 로딩 중 | 에러 (+다시 시도) | 빈 상태 |
|---|---|---|
| ![로딩 중](images/screenshots/state-loading.png) | ![에러](images/screenshots/state-error.png) | ![빈 상태](images/screenshots/state-empty.png) |

- **로딩 중**: 스피너 + "로딩 중..."
- **성공**: 저장소 카드 목록과 언어별 필터 버튼. 카드에는 저장소 이름, 설명(없으면 "설명이 아직 없어요."), 언어, 별 개수, GitHub 링크가 들어갑니다. 위의 [스크린샷](#스크린샷)이 성공 상태입니다.
- **에러**: "프로젝트를 불러올 수 없습니다." + **원인별 안내 문구** + 다시 시도 버튼
- **빈 상태**: "표시할 프로젝트가 없습니다."

> 상태별 화면은 실제 페이지에서 GitHub API 응답을 로딩 중(응답 지연), 403(요청 한도 초과), 빈 목록으로 바꿔서 찍었습니다.

**응답 처리 순서**

1. 상태를 `loading`으로 바꾸고 스피너를 그립니다.
2. 인터넷이 끊겨 있으면(`navigator.onLine`이 false) 요청하지 않고 바로 **네트워크 에러**로 갑니다.
3. `fetchWithTimeout()`으로 요청을 보내고 최대 **8초** 기다립니다.
4. 응답 코드를 **403·429 → 404 → 500번대 → 그 밖의 실패** 순서로 확인하고, 해당하면 그 종류의 에러를 던집니다.
5. 문제가 없으면(`response.ok`) 받은 내용을 `response.json()`으로 바꿉니다.
6. `filter`로 fork 저장소를 빼고, 남은 개수가 **1개 이상이면 `success`, 0개면 `empty`**로 바꿉니다.
7. 3~6 중 어디서든 실패하면 `catch`로 가서 에러 종류를 정하고(`AbortError` → 시간 초과, `TypeError` → 네트워크) 상태를 `error`로 바꿉니다.
8. 마지막에 `renderProjects()`가 바뀐 상태를 보고 화면을 그립니다.

**응답 코드별 처리**

| 상황 | 판단 기준 | 두 번째 줄 안내 |
|---|---|---|
| 요청 한도 초과 | 응답 **403** 또는 **429** | 요청 한도(시간당 60회)를 넘었다는 안내 + **한도가 풀리는 시각** (`X-RateLimit-Reset` 헤더로 계산) |
| 시간 초과 | **8초** 안에 응답 없음 (`AbortController`로 요청 취소) | 응답이 늦으니 인터넷 연결을 확인하고 다시 시도 |
| 네트워크 문제 | 오프라인(`navigator.onLine`) 또는 `fetch`의 `TypeError` | 인터넷 연결이 없거나 불안정 |
| 사용자 없음 | 응답 **404** | GitHub 사용자 정보를 찾을 수 없음 |
| 서버 문제 | 응답 **500번대** | GitHub 서버의 일시적인 문제, 잠시 후 다시 시도 |
| 그 밖의 실패 | 위에 해당하지 않음 | 알 수 없는 문제, 잠시 후 다시 시도 |

**재시도 전략**: 모든 에러 화면에 **다시 시도** 버튼이 있습니다. 자동으로 반복 요청하지는 않는데, 인증 없이 호출하면 **시간당 60회** 한도가 있어서 자동 재시도가 한도를 더 빨리 써 버리기 때문입니다. 대신 한도 초과일 때는 풀리는 시각을 알려 줘서 언제 다시 누르면 되는지 알 수 있게 했습니다.

**데이터 → 카드 변환 흐름**

```
GitHub API 응답 (저장소 배열)
  │
  ├─ filter((repo) => !repo.fork)          ① fork한 저장소 빼기 → projectsState.repos에 저장
  │
  ├─ filter((repo) => 언어 === 선택한 필터)   ② 선택한 언어만 남기기 ('전체'면 건너뜀)
  │
  ├─ map(createProjectCard)                ③ 저장소 1개 → 카드 HTML 1개
  │
  ├─ join('')                              ④ 카드 HTML들을 하나의 문자열로
  │
  └─ projectsGrid.innerHTML = ...          ⑤ 화면에 넣기
```

①은 데이터를 받았을 때 **한 번만**, ②~⑤는 필터를 바꿀 때마다 실행됩니다.

**카드 생성 함수를 따로 둔 이유**: 저장소 1개를 카드 HTML 1개로 바꾸는 일은 `createProjectCard()` 하나에 모았습니다. 카드 모양을 바꿀 때는 이 함수만 고치면 되고, `renderProjects()`는 **어떤 카드를 보여 줄지**(상태, 필터)만 결정합니다. "무엇을 보여 줄지"와 "어떻게 생겼는지"를 나눠서 각각 따로 고치고 확인하기 쉽습니다. 저장소 설명 같은 바깥 데이터는 `escapeHTML()`로 특수문자를 바꾼 뒤 넣어서 HTML로 잘못 해석되지 않게 했습니다.

## 폼 검증 결과별 화면

| 에러 (제출 실패) | 성공 |
|---|---|
| ![폼 에러](images/screenshots/form-error.png) | ![폼 성공](images/screenshots/form-success.png) |

| 결과 | 화면 | 접근성 |
|---|---|---|
| 입력 중 에러 | 해당 칸 **빨간 테두리** + 칸 바로 아래 **빨간 문구** | `aria-invalid="true"`, `aria-describedby`로 칸과 에러 문구 연결, `aria-live`로 문구를 읽어 줌 |
| 제출 실패 | 모든 칸을 검사해 에러 표시 + **첫 번째로 잘못된 칸으로 포커스 이동** | 바로 고칠 칸에서 입력을 이어 갈 수 있음 |
| 제출 성공 | **초록 테두리 상자 + ✓** 성공 문구, 입력칸 비우기 | `role="status"`로 성공 문구를 읽어 줌 |

**피드백 흐름**

```
[입력 즉시]  글자 입력 → input 이벤트 → 그 칸만 검사(validateField)
                ├─ 문제 있음 → 빨간 테두리 + 칸 아래 빨간 문구
                └─ 문제 없음 → 테두리·문구 사라짐
             (이전 성공 메시지는 지움)

[제출할 때]  Send 클릭 → submit 이벤트 → preventDefault(새로고침 막기) → 세 칸 모두 검사
                ├─ 하나라도 문제 → 문제 있는 칸 전부 에러 표시 + 첫 번째 문제 칸으로 포커스
                └─ 모두 통과   → 초록 성공 상자 + 입력칸 비우기
```

| 예시 | 입력 즉시 | 제출할 때 |
|---|---|---|
| 이메일에 `abc@`까지 입력 | "올바른 이메일 형식이 아니에요." 바로 표시 | 그 상태로 Send → 이메일 칸으로 포커스 |
| `abc@email.com`으로 고침 | 에러 문구와 빨간 테두리가 바로 사라짐 | - |
| 세 칸 모두 올바르게 입력 | - | Send → "✓ 메시지가 전송되었습니다." |

에러는 **빨간 글자**, 성공은 **초록 상자와 체크 표시**로 색과 모양을 모두 다르게 해서, 색을 구분하기 어려운 사용자도 결과를 알 수 있게 했습니다.

## Flexbox와 Grid 사용 위치

- **Flexbox = 1차원(한 줄)**: 항목을 가로 **또는** 세로 한 방향으로 늘어놓고 정렬·간격을 맞출 때
- **Grid = 2차원(행과 열)**: 항목을 가로 **와** 세로 칸에 바둑판처럼 동시에 배치할 때

| 위치 | 사용 | 이유 |
|---|---|---|
| 네비게이션 (`.nav`) | Flexbox | 로고·메뉴·버튼을 한 줄에 놓고 `space-between`으로 양 끝 정렬 |
| 메뉴 목록 (`.nav__menu`) | Flexbox | 메뉴 4개를 한 줄로 (모바일에서는 `column`으로 세로) |
| Hero 버튼 (`.hero__buttons`) | Flexbox | 버튼 2개를 가운데로 모으고 간격(`gap`) |
| About (`.about__content`) | Flexbox | 그림과 글 두 덩어리를 모바일은 세로, 태블릿부터 가로로 (`flex-direction` 전환) |
| Skills 뱃지, 필터 버튼 | Flexbox + `flex-wrap` | 개수가 바뀌는 항목을 한 줄로 늘어놓다 넘치면 다음 줄로 |
| 문의 폼 (`.contact__form`) | Flexbox (`column`) | 라벨·입력칸을 세로로 쌓고 `gap`으로 간격 통일 |
| 프로젝트 카드 (`.projects__grid`) | **Grid** | 카드를 행과 열로 동시에 배치, `auto-fit` + `minmax`로 화면 폭에 따라 3열 → 2열 → 1열 자동 |

**만약 서로 바꿔 썼다면?**

| 상황 | Flexbox로 했다면 | Grid로 했다면 |
|---|---|---|
| 프로젝트 카드 4장 (한 줄에 3장) | `flex-wrap`으로 넘긴 마지막 줄의 카드 1장이 혼자 늘어나거나 다른 줄과 폭이 달라져 **열이 안 맞음** | 모든 줄이 같은 열에 맞춰 정렬되고, 남은 칸은 비워 둠 ✅ |
| 메뉴 줄 (로고 · 메뉴 · 버튼) | 내용 길이만큼만 자리를 차지하고 `space-between`으로 양 끝 정렬 ✅ | 칸 폭을 미리 정해야 해서, 메뉴 글자가 바뀌면 칸 크기도 다시 계산해야 함 |
| Skills 뱃지 (글자 길이가 제각각) | 뱃지마다 글자 길이만큼 폭을 가지며 자연스럽게 다음 줄로 ✅ | 모든 칸이 같은 폭이라 짧은 `CSS` 뱃지와 긴 `Git / GitHub` 뱃지가 같은 크기가 됨 |

정리하면 **내용 크기에 맞춰 한 줄로 흘러가게 하고 싶으면 Flexbox**, **칸을 먼저 정하고 행과 열을 맞추고 싶으면 Grid**를 씁니다.

## CSS 변수 설계

`:root`에 값을 모으고, 이름의 **앞부분(접두사)으로 종류를 구분**했습니다.

| 접두사 | 종류 | 예시 |
|---|---|---|
| `--color-` | 색상 (다크 모드에서 값이 바뀜) | `--color-bg`, `--color-text`, `--color-primary`, `--color-error` |
| `--font-` | 글꼴, 글자 크기 | `--font-base`, `--font-size-base` |
| `--space-` | 간격 (xs < sm < md < lg < xl) | `--space-sm: 12px`, `--space-lg: 40px` |
| `--radius-`, `--container-` | 공통 모양, 레이아웃 | `--radius-pill`, `--container-width` |
| `--btn-`, `--card-` | **컴포넌트 전용 값** | `--btn-padding`, `--card-padding`, `--card-radius` |

**색상 · 폰트 · 간격 변수 구분**

| 구분 | 변수 | 값 | 쓰는 곳 |
|---|---|---|---|
| 색상 | `--color-bg` | `#f3e8ff` (다크 `#17131f`) | 페이지 배경 |
| | `--color-surface` | `#ffffff` (다크 `#241e30`) | 카드, 입력칸, 뱃지 배경 |
| | `--color-text` / `--color-muted` | 진한 글자 / 흐린 글자 | 본문 / 설명 |
| | `--color-primary` | `#8b5cf6` (다크 `#a78bfa`) | 버튼, 링크, 강조 |
| | `--color-error` / `--color-success` | 빨강 / 초록 | 폼 에러 / 성공 |
| 폰트 | `--font-base` | `sans-serif` | 페이지 전체 글꼴 |
| | `--font-size-base` | `16px` | 본문, 입력칸, 버튼 글자 |
| 간격 | `--space-xs` · `sm` · `md` · `lg` · `xl` | `8` · `12` · `16` · `40` · `80px` | 작은 틈 → 섹션 사이처럼 점점 큰 여백 |

- **색상**만 다크 모드에서 값이 바뀌고, **폰트와 간격**은 테마와 상관없이 같습니다.
- 간격은 `xs`부터 `xl`까지 **크기 순서대로 이름을 붙여서**, 숫자를 외우지 않아도 "조금 띄우기 = sm, 섹션 사이 = xl"처럼 고를 수 있습니다.

**var() 사용 예**

```css
.btn {
  padding: var(--btn-padding);              /* 버튼 크기는 버튼 변수로 */
  border-radius: var(--btn-radius);
}

.project-card {
  padding: var(--card-padding);             /* 카드 여백은 카드 변수로 */
  background-color: var(--color-surface);   /* 색은 색상 변수로 → 다크 모드 자동 대응 */
  box-shadow: var(--shadow);
}

.section {
  max-width: var(--container-width);        /* 1920px 이상에서는 변수 값만 1200px로 바꿈 */
  padding: var(--space-xl) 20px;
}
```

- **색상 변수** 덕분에 다크 모드는 변수 값만 한 세트 더 만들면 됩니다.
- **컴포넌트 변수**(`--btn-`, `--card-`)는 이름만 봐도 어느 부품의 값인지 알 수 있고, 버튼이나 카드 모양을 바꿀 때 그 변수만 고치면 됩니다.
- **레이아웃 변수**(`--container-width`)는 대형 모니터용 미디어 쿼리에서 값 하나만 바꿔 메뉴와 모든 섹션의 폭을 함께 넓힙니다.

## 접근성

**시맨틱 태그가 스크린리더에 주는 도움**

스크린리더(화면을 소리로 읽어 주는 프로그램) 사용자는 페이지 전체를 처음부터 듣지 않고, `header`, `nav`, `main`, `footer` 같은 **랜드마크(구역 표시)** 사이를 단축키로 건너뛰며 원하는 곳을 찾습니다. 모든 것을 `div`로 만들면 이런 구역 정보가 없어서 처음부터 끝까지 들어야 합니다. 또 `h1`(이름) → `h2`(섹션 제목) → `h3`(카드 제목)으로 제목 단계를 지켜서 **제목 목록만 듣고도** 페이지 구조를 파악할 수 있습니다.

**태그별 접근성 효과 예시**

| 태그 | 역할 | 스크린리더 사용자가 겪는 일 (예시) |
|---|---|---|
| `<header>` | 머리글 | "배너" 구역으로 안내 → 사이트 이름과 메뉴가 있는 곳임을 앎 |
| `<nav aria-label="주요 메뉴">` | 길 안내 | "주요 메뉴, 내비게이션"이라고 읽어 줌 → 메뉴만 골라서 바로 이동 |
| `<main>` | 본문 | "본문"으로 바로 건너뛰기 → 매번 메뉴를 다시 듣지 않아도 됨 |
| `<section>` + `<h2>` | 주제별 구역 | 제목 목록에서 "About Me, Skills, Projects, Contact"를 골라 바로 이동 |
| `<article>` | 독립된 내용 | 프로젝트 카드 하나하나를 별개의 글로 인식 |
| `<footer>` | 바닥글 | "정보" 구역 → 저작권과 링크가 있는 곳임을 앎 |
| `<button>` | 누르는 것 | "다크 모드로 전환, 버튼"처럼 **누를 수 있다는 것**을 알려 줌 (`<div>`로 만들면 그냥 글자로 읽힘) |
| `<label for>` | 입력칸 이름 | 입력칸에 들어가면 "이메일, 입력란"처럼 칸 이름을 함께 읽어 줌 |

| 적용한 것 | 도움을 받는 사람 / 효과 |
|---|---|
| `<nav aria-label="주요 메뉴">` | 스크린리더가 "주요 메뉴, 내비게이션"이라고 알려 줌 |
| **본문 바로가기** 링크 | 키보드 사용자가 Tab 한 번 + Enter로 메뉴를 건너뛰고 본문으로 이동 |
| 키보드 포커스 표시 (`:focus-visible`) | Tab으로 이동할 때 지금 위치에 보라색 테두리 (마우스 클릭 때는 안 보임) |
| 햄버거 `aria-expanded`, `aria-label` | 메뉴가 열렸는지 닫혔는지, 버튼이 무엇을 하는지 읽어 줌 |
| 햄버거 **Esc 키로 닫기**, 포커스 이동 | 열면 첫 메뉴로, 닫으면 햄버거 버튼으로 포커스가 돌아옴 |
| 메뉴 이동 시 포커스 이동 | 링크로 이동한 섹션부터 이어서 읽거나 Tab 이동 가능 |
| 필터 버튼 `aria-pressed` | 어떤 필터가 선택되어 있는지 알려 줌 |
| 폼 `label`, `aria-invalid`, `aria-describedby`, `aria-live`, `role="status"` | 칸 이름, 에러 여부와 이유, 성공 메시지를 읽어 줌 |
| Projects 상태 영역 `aria-live` | 로딩 → 결과로 바뀐 내용을 읽어 줌 |
| 이미지 `alt` | 그림 내용을 글로 알려 줌 |
| `prefers-reduced-motion` | 움직임 줄이기를 켠 사람에게 애니메이션·타이핑 효과를 끔 |

## 성능과 최적화

**파일 크기와 요청 수**

| 파일 | 크기 |
|---|---|
| `index.html` | 약 5KB |
| `css/styles.css` | 약 17KB |
| `js/app.js` | 약 23KB |
| `images/profile.svg` | 약 0.2KB |
| **합계** | 약 46KB (gzip 압축 시 약 14KB) |

- **외부 라이브러리·웹 폰트 0개**: 추가로 받아야 하는 파일이 없고, 페이지에 필요한 요청은 HTML·CSS·JS·SVG 4개뿐입니다.
- 이미지는 확대해도 깨지지 않고 아주 작은 **SVG** 하나만 씁니다. README용 스크린샷은 페이지에서 불러오지 않습니다.
- JS는 `defer`로 불러와서 HTML을 그리는 것을 막지 않습니다.
- 미션 조건(순수 HTML/CSS/JS)에 따라 번들러(파일을 하나로 묶는 도구)나 압축(minify) 도구는 쓰지 않았습니다. 파일이 3개뿐이라 묶을 필요가 크지 않고, 공부용으로 주석을 남겨 두었습니다. 배포용으로 주석과 공백을 지우는 압축을 하면 크기를 더 줄일 수 있습니다.

**모바일 환경 속도 측정**

| 조건 | 첫 화면 표시 (FCP) | 페이지 로드 완료 |
|---|---|---|
| 느린 모바일 (지연 150ms, 다운로드 1.6Mbps, CPU 4배 느리게, 화면 412×823) | 약 **0.62초** | 약 **0.63초** |
| 데스크톱 (제한 없음, 화면 1440×900) | - | 약 **0.07초** |

> 측정 방법: 헤드리스 Chrome에서 위 조건으로 네트워크와 CPU를 느리게 만들고 3번 측정한 가운데 값입니다. 캐시를 끄고 측정했고, GitHub API 응답 시간은 포함하지 않았습니다(비동기로 따로 불러오기 때문에 첫 화면 표시를 막지 않음). 실제 기기 결과와는 다를 수 있어서, Chrome 개발자 도구(`F12`) → **Lighthouse** → **모바일**로 직접 확인해 볼 수 있습니다.

## 미션 체크리스트

### 1. 프로젝트 기본 구성
- [x] 폴더 구조 분리: `index.html`, `css/`, `js/`, `images/`
- [x] 외부 스타일시트와 JavaScript 파일을 HTML에 연결
- [x] VS Code + Live Server로 개발 환경 구성

### 2. HTML 구조 (시맨틱 마크업)
- [x] `div`만 쓰지 않고 시맨틱 태그 사용 (`header`, `nav`, `main`, `section`, `article`, `footer`)
- [x] Hero / About / Skills / Projects / Contact / Footer 섹션 포함
- [x] 네비게이션에 각 섹션으로 이동하는 앵커 링크
- [x] 모든 이미지에 의미 있는 `alt` 속성
- [x] 폼 요소에 `<label>` 연결 (for-id 매칭)

### 3. CSS 스타일링 (레이아웃 & 반응형)
- [x] 외부 스타일시트(`css/styles.css`) 사용
- [x] CSS 변수(`:root`)로 색상, 폰트, 간격 정의
- [x] 다크 모드용 CSS 변수 별도 정의 (`.dark, [data-theme="dark"]`)
- [x] 네비게이션: Flexbox (로고 왼쪽, 메뉴 오른쪽)
- [x] Projects 카드: Grid (`auto-fit`, `minmax`)
- [x] 모바일 퍼스트, 브레이크포인트 768px / 1024px (+ 480px, 1920px 보정: [반응형 설계](#반응형-설계))
- [x] 모바일에서 네비게이션 숨김 + 햄버거 버튼 표시
- [x] 버튼, 카드에 hover 효과 + transition
- [x] 카드에 box-shadow

### 4. JavaScript 기초 (DOM & 이벤트)
- [x] JavaScript 파일을 `defer` 속성으로 연결
- [x] `var` 대신 `const`, `let`만 사용
- [x] `onclick` 속성 없이 `addEventListener`로 이벤트 연결 (이유와 중복 등록 방지: [addEventListener를 쓰는 이유](#addeventlistener를-쓰는-이유))
- [x] `querySelector`, `querySelectorAll`로 요소 선택
- [x] `textContent`, `innerHTML`로 내용 변경
- [x] `classList.add`, `remove`, `toggle`로 클래스 조작
- [x] `click`, `submit`, `scroll`, `input` 이벤트 처리
- [x] `event.preventDefault()`로 기본 동작 방지

### 5. 인터랙션 구현
- [x] 햄버거 메뉴 토글 (`classList.toggle('active')`)
- [x] 부드러운 스크롤
- [x] 스크롤 탑 버튼 (300px 이상에서 표시)
- [x] 네비게이션 스타일 변경 (60px 이상에서 배경색 변경)
- [x] 다크 모드 + 로컬스토리지 저장 (`classList.toggle('dark', isDark)`로 테마 클래스 전환)
- [x] 스크롤 애니메이션 (Intersection Observer, threshold 0.2)

### 6. 폼 UX
- [x] 문의 폼 (이름, 이메일, 메시지)
- [x] 필수값 검증 (빈 필드 제출 불가)
- [x] 이메일 형식 검증
- [x] 입력 필드 근처에 에러 메시지 표시
- [x] 제출 시 `event.preventDefault()` + 성공 메시지 표시

### 7. ES6+ 문법 & 배열 메서드
- [x] 화살표 함수
- [x] 템플릿 리터럴로 HTML 동적 생성
- [x] 구조분해 할당
- [x] `map`(데이터 → 카드), `filter`(fork 제외), `forEach`(배열 순회)

### 8. 비동기 처리 & API 연동
- [x] `fetch` + `async/await`로 GitHub API 호출 (`/users/iyeon0654/repos`)
- [x] 로딩 / 성공 / 에러(+재시도 버튼) / 빈 상태 UI
- [x] `try/catch`로 에러 처리
- [x] 레이트 리밋(403) 발생 시 에러 상태 UI 표시

### 9. 상태 관리 패턴
- [x] 다크 모드 토글 → 테마 상태 변경 → 전체 화면 스타일 변경
- [x] API 호출 → 로딩/성공/에러 상태 변경 → Projects 렌더링 변경
- [x] 폼 입력 → 유효성 상태 변경 → 에러 메시지 표시/숨김
- [x] (선택) 필터 버튼 클릭 → 필터 상태 변경 → 프로젝트 목록 변경

### 10. 배포
- [x] GitHub Pages 배포
- [x] 배포된 URL에서 모든 기능 동작
- [x] README에 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷 포함

### 제약 사항
- [x] 외부 라이브러리 없이 순수 HTML, CSS, JavaScript만 사용
- [x] 인라인 스타일(`style="..."`) 사용하지 않음
- [x] 최신 Chrome 브라우저에서 정상 동작

### 보너스 과제 (선택)
- [x] 프로젝트 언어별 필터링 (`array.filter()`)
- [x] Hero 타이핑 효과
- [ ] 폼 실제 전송 (Formspree / EmailJS)
- [x] 시스템 다크 모드 감지 (`prefers-color-scheme`, 설정 변경 시 실시간 반영)

## 참고

- 문의 폼은 유효성 검사와 성공 메시지 표시까지 구현했으며, 실제 이메일 전송은 하지 않습니다.
- 시스템 설정이 다크 모드이면 처음 방문할 때 다크 모드로 시작하고, 버튼으로 직접 고르기 전까지는 시스템 설정 변경을 실시간으로 따라갑니다. (`prefers-color-scheme`)
- 움직임 줄이기 설정을 켠 사용자에게는 타이핑 효과와 스크롤 애니메이션을 보여 주지 않습니다. (`prefers-reduced-motion`)

---

## 공부 노트

이 프로젝트를 만들면서 **같이 배운 내용**을 비전공자 눈높이로 정리한 노트입니다.
위에서부터 순서대로 읽으면 "웹페이지가 어떻게 만들어지는지 → 어떻게 움직이는지 → 어떻게 세상에 올리는지"가 이어집니다.

> 💡 **공부 팁**: 설명을 읽고 끝내지 말고, 코드 한 줄을 **지웠다가 `Ctrl + Z`로 되돌려 보세요.** 화면에서 무엇이 사라지는지 보면 그 줄이 하는 일을 바로 알 수 있어요. 각 항목의 🧪 **직접 해보기**가 그 연습이에요.

### 공부 노트 목차

**1부. 웹페이지 만들기 (HTML, CSS)**
1. [웹페이지의 세 가지 재료](#1-웹페이지의-세-가지-재료)
2. [HTML 기초](#2-html-기초)
3. [시맨틱 태그와 구조 설계](#3-시맨틱-태그와-구조-설계)
4. [CSS 기초](#4-css-기초)
5. [CSS 변수와 다크 모드](#5-css-변수와-다크-모드)
6. [여백 padding과 margin](#6-여백-padding과-margin)
7. [Flexbox와 Grid](#7-flexbox와-grid)
8. [반응형과 모바일 퍼스트](#8-반응형과-모바일-퍼스트)
9. [hover transition 애니메이션](#9-hover-transition-애니메이션)

**2부. 웹페이지 움직이기 (JavaScript)**

10. [JavaScript 기초 문법](#10-javascript-기초-문법)
11. [DOM 선택과 이벤트](#11-dom-선택과-이벤트)
12. [상태와 렌더링 흐름](#12-상태와-렌더링-흐름)
13. [배열 메서드 map filter forEach](#13-배열-메서드-map-filter-foreach)
14. [비동기 처리와 GitHub API](#14-비동기-처리와-github-api)
15. [그 밖의 기능들](#15-그-밖의-기능들)

**3부. 저장하고 올리기 (Git, 배포)**

16. [Git과 GitHub](#16-git과-github)
17. [GitHub Pages 배포](#17-github-pages-배포)
18. [개발 환경과 자주 겪은 문제](#18-개발-환경과-자주-겪은-문제)
19. [과제 목표 설명 연습](#19-과제-목표-설명-연습)

---

### 1. 웹페이지의 세 가지 재료

웹페이지는 세 종류의 파일이 힘을 합쳐 만들어져요. 사람 몸에 비유하면 이렇습니다.

| 파일 | 비유 | 하는 일 | 이 프로젝트의 파일 |
|---|---|---|---|
| **HTML** | 뼈대 | 제목, 사진, 버튼 같은 **내용과 구조** | `index.html` |
| **CSS** | 옷, 화장 | 색깔, 크기, 배치 같은 **꾸미기** | `css/styles.css` |
| **JavaScript** | 근육 | 버튼을 누르면 뭔가 바뀌는 **움직임** | `js/app.js` |

그래서 만드는 순서도 **뼈대(HTML) → 옷(CSS) → 움직임(JS)** 이었어요.
React, Vue 같은 유명한 도구들도 결국 브라우저에서는 이 세 가지로 바뀌어서 동작해요. 그래서 이 세 가지가 웹 개발의 기초예요.

---

### 2. HTML 기초

#### 태그

HTML은 `< >` 꺾쇠로 감싼 **태그**로 이루어져 있어요. 대부분 **여는 태그**와 **닫는 태그**가 짝을 이뤄요.

```html
<title>아연의 첫 웹사이트</title>
 ↑ 여는 태그             ↑ 닫는 태그 (앞에 / 가 붙음)
```

그 사이에 든 것이 태그의 "알맹이"예요. 상자에 물건을 넣고 뚜껑을 닫는 것과 같아요.

#### head와 body

```html
<!DOCTYPE html>          ← "이건 HTML 문서예요" 표시
<html lang="ko">         ← 페이지 전체를 감싸는 가장 큰 상자 (한국어 페이지)
<head>                   ← 화면에 안 보이는 설정
  <meta charset="UTF-8">                 ← 한글 안 깨지게
  <meta name="viewport" content="...">   ← 휴대폰에서도 화면 크기에 맞게
  <title>아연의 첫 웹사이트</title>        ← 브라우저 탭 제목
  <link rel="stylesheet" href="css/styles.css">   ← 옷(CSS) 연결
  <script src="js/app.js" defer></script>       ← 근육(JS) 연결
</head>
<body>                   ← 여기부터 화면에 실제로 보이는 내용
```

- `<head>`는 **설정과 연결**, `<body>`는 **보이는 내용**이에요.
- HTML은 **위에서 아래로 쓴 순서대로** 화면에 쌓여요. CSS를 입히기 전에는 글자와 그림이 세로로 쭉 나열돼 보여요.

#### class (이름표)

```html
<img src="images/profile.svg" alt="..." class="about__img">
```

`class`는 태그에 붙이는 **이름표**예요. CSS와 JS는 이 이름표를 보고 "누구를 꾸밀지, 누구를 움직일지" 찾아요.
이름표는 띄어쓰기로 여러 개 붙일 수 있어요. 예를 들어 `class="btn btn--primary"`는 "버튼 공통 모양" + "보라색으로 꽉 찬 모양" 두 개를 붙인 거예요.

> 이름에 쓴 `__`와 `--`는 **BEM**이라는 이름 짓기 습관이에요. `nav__link`는 "nav 안의 link", `btn--primary`는 "btn의 primary 버전"이라는 뜻이에요. 이름만 봐도 어디에 속한 건지 알 수 있어요.

🧪 **직접 해보기**: `<title>` 안의 글자를 바꾸고 저장하면 브라우저 탭 제목이 바뀌어요.

---

### 3. 시맨틱 태그와 구조 설계

#### 시맨틱 태그란?

**이름만 봐도 역할을 알 수 있는 태그**예요. 모든 걸 `<div>`로 감싸도 화면은 똑같이 만들 수 있지만, 그러면 코드만 보고는 어디가 메뉴고 어디가 본문인지 알 수 없어요.

| 태그 | 뜻 | 이 프로젝트에서 |
|---|---|---|
| `<header>` | 머리글 | 맨 위 로고와 메뉴 영역 |
| `<nav>` | 내비게이션(길 안내) | 메뉴 링크 모음 |
| `<main>` | 본문 | Hero부터 Contact까지 |
| `<section>` | 주제별 구역 | Hero, About, Skills, Projects, Contact |
| `<article>` | 혼자 떼어 놔도 의미가 있는 내용 | 프로젝트 카드 하나하나 |
| `<footer>` | 바닥글 | 저작권, GitHub 링크 |

#### 왜 쓰나요?

1. **사람이 읽기 쉬워요.** 코드를 열자마자 구조가 보여요.
2. **시각장애인용 스크린리더**가 "여기는 메뉴, 여기는 본문"이라고 정확히 읽어 줄 수 있어요.
3. **검색엔진**이 페이지의 중요한 내용이 어디인지 이해해요.

#### 이 프로젝트의 구조 설계 기준

```
<body>
 ├─ <header>              ← 어느 위치에서든 필요한 메뉴
 │   └─ <nav>
 ├─ <main>                ← 본문은 하나로 묶음
 │   ├─ <section id="hero">      첫인상 (인사말 + 버튼)
 │   ├─ <section id="about">     나는 누구인가
 │   ├─ <section id="skills">    무엇을 할 수 있나
 │   ├─ <section id="projects">  무엇을 만들었나 → 카드마다 <article>
 │   └─ <section id="contact">   연락하기
 └─ <footer>              ← 저작권, 링크
```

- **기준 1**: 방문자가 위에서 아래로 읽는 순서대로 "인사 → 소개 → 실력 → 결과물 → 연락" 흐름으로 배치했어요.
- **기준 2**: 주제가 바뀔 때마다 `<section>`으로 나눴어요.
- **기준 3**: 프로젝트 카드는 하나만 떼어 놔도 의미가 있어서 `<article>`을 썼어요.

#### 함께 지킨 규칙들

- **앵커 링크**: 메뉴의 `href="#about"`은 `id="about"`인 섹션으로 이동하라는 뜻이에요.
- **alt 속성**: `<img alt="이아연의 프로필 일러스트">`처럼 그림을 글로 설명해요. 그림이 안 뜨거나 스크린리더로 읽을 때 이 글이 대신 나와요.
- **label의 for와 input의 id 맞추기**: `<label for="email">`과 `<input id="email">`처럼 이름을 같게 하면, 글자 "이메일"을 눌러도 입력칸이 선택돼요.

---

#### 스크린리더로 들으면 이렇게 달라요

시각장애인은 **스크린리더**(화면을 소리로 읽어 주는 프로그램)로 웹을 써요. 시맨틱 태그를 쓰면 이렇게 들려요.

| 태그 | 이렇게 들려요 (예시) | 덕분에 할 수 있는 일 |
|---|---|---|
| `<nav aria-label="주요 메뉴">` | "주요 메뉴, 내비게이션" | 메뉴가 어디 있는지 바로 알고 이동 |
| `<main>` | "본문" | 메뉴를 매번 다시 듣지 않고 본문으로 건너뛰기 |
| `<h2>Skills</h2>` | "제목 2단계, Skills" | 제목만 쭉 듣고 원하는 섹션으로 이동 |
| `<button>` | "다크 모드로 전환, 버튼" | 누를 수 있는 것이라는 걸 앎 |
| `<label for="email">` | "이메일, 입력란" | 지금 어떤 칸에 쓰고 있는지 앎 |

모두 `<div>`로 만들면 그냥 "글자, 글자, 글자…"로만 들려서, 페이지를 처음부터 끝까지 다 들어야 원하는 곳을 찾을 수 있어요.

#### 키보드만으로도 쓸 수 있게

마우스를 못 쓰는 사람은 **Tab**(다음으로 이동), **Enter**(누르기), **Esc**(닫기) 키로 웹을 써요. 그래서 이런 것들을 넣었어요.

| 넣은 것 | 어떻게 동작하나요 | 어디에 |
|---|---|---|
| **본문 바로가기** | 페이지를 열고 Tab을 한 번 누르면 왼쪽 위에 "본문 바로가기" 버튼이 나타나요. Enter를 누르면 메뉴를 건너뛰고 본문으로 가요. | `index.html`의 `.skip-link`, CSS의 `.skip-link:focus` |
| **포커스 테두리** | Tab으로 이동하면 지금 위치에 보라색 테두리가 생겨요. 마우스로 클릭할 때는 안 생겨요. | CSS의 `:focus-visible` |
| **메뉴 포커스 이동** | ☰을 열면 첫 메뉴로, Esc로 닫으면 ☰ 버튼으로 커서가 돌아와요. | `app.js` 3번 `openMenu()`, `closeMenu()` |
| **섹션 포커스 이동** | 메뉴를 눌러 이동하면 그 섹션부터 이어서 읽거나 Tab할 수 있어요. | `app.js` 4번 |

**모바일 메뉴를 닫는 방법은 4가지**예요. ✕ 버튼 누르기, **Esc** 키, 메뉴 **바깥 아무 곳이나 클릭**, 메뉴 항목 클릭. 바깥 클릭은 `handleOutsideClick()`이 "누른 곳이 메뉴 줄(`.nav`) 안이 아니면 닫기"로 처리해요.

**`tabindex="-1"`은 뭐예요?** `<main>`이나 `<section>`은 원래 버튼처럼 포커스를 받을 수 없는 태그예요. 그래서 `tabindex="-1"`을 붙여서 "**Tab으로는 안 멈추지만, JS가 포커스를 줄 수는 있는**" 상태로 만들었어요. 본문 바로가기나 메뉴로 이동할 때 이 덕분에 포커스가 본문·섹션으로 옮겨가요. 커다란 섹션 전체에 포커스 테두리가 생기면 보기 안 좋아서 CSS에서 `[tabindex="-1"]:focus { outline: none; }`으로 테두리만 없앴어요.

> 🧪 **직접 해보기**: 사이트를 열고 마우스를 놓은 채로 **Tab 키만** 계속 눌러 보세요. 보라색 테두리가 버튼과 링크를 차례로 따라가요.

#### 화면엔 안 보이는 안내: aria 속성

`aria-`로 시작하는 속성은 화면에는 아무것도 안 바뀌고, **스크린리더에게만** 추가 정보를 알려 줘요.

| 속성 | 뜻 | 이 프로젝트에서 |
|---|---|---|
| `aria-label` | 이 요소의 이름 | 🌙 버튼에 "다크 모드로 전환" (아이콘만 있으면 뭔지 모르니까) |
| `aria-expanded` | 펼쳐져 있는지 | ☰ 버튼: 메뉴가 열렸으면 `true` |
| `aria-pressed` | 눌려 있는지 | 필터 버튼: 선택된 필터만 `true` |
| `aria-invalid` | 입력이 틀렸는지 | 폼 칸: 에러가 있으면 `true` |
| `aria-describedby` | 이 칸의 설명은 저기 있어요 | 이메일 칸 ↔ 그 아래 에러 문구(`email-error`) 연결 |
| `aria-live` | 내용이 바뀌면 읽어 줘요 | 에러 문구, Projects 로딩·결과 영역 |
| `role="status"` | 상태 알림이에요 | 폼 성공 메시지 |

예를 들어 이메일 칸에 `abc@`를 쓰면, 눈으로 보는 사람은 빨간 글자를 보고, 스크린리더 사용자는 "이메일, 입력란, 잘못됨, 올바른 이메일 형식이 아니에요"처럼 **같은 정보를 소리로** 들어요.

### 4. CSS 기초

#### 기본 모양

```css
.about__img {      ← 누구를 꾸밀지 (선택자)
  width: 200px;    ← 무엇을: 어떻게 (속성: 값;)
}
```

- **점(`.`) + 이름표**: 그 이름표가 붙은 것을 꾸며요.
- **중괄호 `{ }`** 안에 꾸밀 내용을 적어요.
- 줄 끝의 **세미콜론(`;`)**을 꼭 붙여요.

#### 선택자 응용

| 쓰는 법 | 뜻 | 예시 |
|---|---|---|
| `.a, .b` (쉼표) | a와 b를 **똑같이** 꾸미기 | `.nav__logo, .nav__link` |
| `.a b` (띄어쓰기) | a **안에 있는** b 태그 | `.form__group input` |
| `.a:hover` | 마우스를 **올렸을 때만** | `.btn:hover` |
| `.a.b` (붙여 쓰기) | a와 b 이름표가 **둘 다** 붙은 것 | `.nav__menu.active` |

- 같은 선택자를 여러 번 써도 내용이 **합쳐져요.**
- `font-family: inherit;`의 `inherit`는 "바깥의 값을 **물려받아라**"라는 뜻이에요. 입력칸과 버튼은 페이지 글꼴을 안 따라가서 이걸 넣었어요.

#### ⚠️ 우리가 실제로 겪은 실수 두 가지

1. **오타는 조용히 무시돼요.** `width`를 `widih`라고 쳤더니 오류 메시지도 없이 그림 크기가 그대로였어요. CSS는 모르는 단어를 만나면 그냥 건너뛰어요. **안 될 때는 철자부터** 확인하세요. VS Code가 물결 밑줄로 힌트를 주기도 해요.
2. **설명용 글자를 같이 붙여 넣으면 그 줄이 망가져요.** `font-family: inherit;    ← 추가`처럼 화살표 메모까지 들어가서 몇 줄이 동작하지 않았어요. CSS 안에 메모를 남기고 싶으면 `/* 이렇게 */` 주석으로 써야 해요.

🧪 **직접 해보기**: `.footer`의 `text-align: center;`를 지우고 저장하면 글자가 왼쪽으로 가요. `Ctrl + Z`로 되돌리세요.

---

### 5. CSS 변수와 다크 모드

#### CSS 변수 = 색깔에 붙인 이름표

색 코드를 여기저기 직접 쓰면, 색을 바꿀 때 전부 찾아서 고쳐야 해요. 그래서 한 곳에 이름을 붙여 모아 둬요.

```css
:root {                         /* 페이지 전체에서 쓸 이름표를 모아 두는 자리 */
  --color-bg: #f3e8ff;          /* -- 두 개로 시작하면 변수 */
  --color-text: #2d2438;
  --color-primary: #8b5cf6;
  --space-md: 16px;             /* 색깔뿐 아니라 간격, 폰트도 변수로 */
  --card-padding: 24px;         /* 특정 부품(카드)에만 쓰는 값은 부품 이름으로 시작 */
}

body {
  background-color: var(--color-bg);   /* var(이름) = 이름표에 든 값 꺼내 쓰기 */
  color: var(--color-text);
}
```

`--color-bg` 한 줄만 바꿨더니 `body`는 건드리지도 않았는데 페이지 배경이 전부 바뀌었던 것, 그게 변수를 쓰는 이유예요.

#### 다크 모드의 원리

```css
.dark,
[data-theme="dark"] {        /* <html class="dark"> 또는 data-theme="dark"일 때만 */
  --color-bg: #17131f;       /* 이름표의 "값"만 바꿔 끼움 */
  --color-text: #ece6f5;
  --color-primary: #a78bfa;
}
```

- 나머지 CSS는 전부 `var(--color-bg)`처럼 **이름표로만** 색을 쓰고 있어요.
- 그래서 JS가 `<html>`에 `classList.toggle('dark', isDark)`로 `.dark` 클래스를 붙이기만 하면, 이름표의 값이 바뀌면서 **페이지 전체 색이 한 번에** 바뀌어요. (같은 상태를 `data-theme` 속성에도 기록해 둬요.)
- 다크 모드를 만들 때 CSS를 새로 쓴 게 아니라 **이름표 값만 한 세트 더** 만든 거예요.

---

#### 변수를 종류별로 나누기

이름 앞부분만 봐도 무슨 변수인지 알 수 있게 **종류별로 이름을 지었어요.**

| 종류 | 이름 | 예 | 다크 모드에서 |
|---|---|---|---|
| 색상 | `--color-...` | `--color-bg`, `--color-primary` | **값이 바뀜** |
| 폰트 | `--font-...` | `--font-base`, `--font-size-base` | 그대로 |
| 간격 | `--space-...` | `xs`(8) < `sm`(12) < `md`(16) < `lg`(40) < `xl`(80) | 그대로 |
| 레이아웃 | `--container-width`, `--header-height` | 내용 최대 폭 `1000px`, 메뉴 줄 높이 `64px` | 그대로 |
| 모양 | `--radius`, `--radius-pill` | 둥근 모서리 `8px`, 알약 모양 `999px` | 그대로 |
| 부품 전용 | `--btn-...`, `--card-...` | `--btn-padding`, `--card-radius` | 그대로 |

간격은 옷 사이즈처럼 **xs, sm, md, lg, xl** 순서로 이름을 붙여서 숫자를 외우지 않아도 돼요. "조금만 띄우기는 sm, 섹션 사이는 xl" 이런 식이에요.

`--container-width`는 메뉴 줄과 모든 섹션이 함께 쓰는 **최대 폭**이에요. 1920px 이상 대형 모니터에서는 이 변수 값만 `1200px`로 바꿔서, 메뉴와 섹션 폭이 **한 번에 같이** 넓어져요.

```css
@media (min-width: 1920px) {
  :root {
    --container-width: 1200px;   /* 값 하나만 바꾸면 이 변수를 쓰는 곳이 전부 바뀜 */
  }
}
```

### 6. 여백 padding과 margin

액자에 비유하면 쉬워요.

```
  ┌──── margin (액자와 벽 사이 거리) ────┐
  │  ┌─── 액자 테두리 (border) ───┐       │
  │  │  padding (그림과 테두리 사이) │       │
  │  │       [ 그림 = 내용 ]         │       │
  │  └──────────────────────────────┘       │
  └─────────────────────────────────────────┘
```

| 속성 | 위치 | 이 프로젝트에서 |
|---|---|---|
| `padding` | 상자 **안쪽** 여백 | 버튼 글자와 테두리 사이 `padding: 12px 24px` |
| `margin` | 상자 **바깥쪽** 여백 | 제목 아래 간격 `margin-bottom` |
| `border` | 테두리 | `border: 2px solid 보라색` (두께, 실선, 색) |

- 값을 두 개 쓰면 **위아래, 좌우** 순서예요. `padding: 12px 24px` = 위아래 12, 좌우 24.
- **`margin: 0 auto`**: 좌우 바깥 여백을 자동으로 똑같이 나눠서 상자를 **가운데**로 보내요. `max-width: 1000px`과 같이 써서 큰 모니터에서도 내용이 가운데 적당한 폭으로 보이게 했어요.
- **`box-sizing: border-box`**: padding을 넣어도 상자 전체 크기가 커지지 않게 해요. 크기 계산이 쉬워져서 거의 모든 사이트가 맨 위에 넣어요.
- `<p>`, `<ul>` 같은 태그는 브라우저가 **기본 여백**을 넣어요. 빈 에러 메시지 자리(`<p class="form__error">`)가 공간을 차지해서 `margin: 0`으로 없앴어요.

---

### 7. Flexbox와 Grid

둘 다 **상자 안의 내용물을 배치하는 방법**이에요.

#### Flexbox: 한 줄로 줄 세우기

책장 **한 칸**에 책을 옆으로 나란히 꽂는다고 생각하면 돼요.

```css
.nav {
  display: flex;                    /* 안에 든 것을 가로로 나란히 */
  justify-content: space-between;   /* 첫 번째는 맨 왼쪽, 마지막은 맨 오른쪽 */
  align-items: center;              /* 세로 방향 가운데 맞춤 */
}
```

| 속성 | 뜻 |
|---|---|
| `display: flex` | 가로로 나란히 (핵심) |
| `justify-content` | 가로 방향 정렬: `center`(가운데로 모으기), `space-between`(양 끝으로 벌리기) |
| `align-items: center` | 세로 방향 가운데 맞춤 |
| `gap` | 내용물 사이 간격 |
| `flex-wrap: wrap` | 공간이 모자라면 **다음 줄로** 넘기기 |
| `flex-direction: column` | 가로 대신 **세로**로 줄 세우기 |

**이 프로젝트에서 Flexbox를 쓴 곳**: 메뉴 줄(로고 왼쪽, 메뉴 가운데, 버튼 오른쪽), 메뉴 목록, Hero 버튼 두 개, Skills 뱃지, About(그림 + 글), 문의 폼(세로 배치), 필터 버튼.

**상자 안의 상자**: Flexbox는 **바로 안에 든 것만** 줄 세워요. 그래서 `<nav>`와 그 안의 `<ul>`에 각각 `display: flex`를 따로 줬어요.

#### Grid: 바둑판처럼 배치하기

가로와 세로를 **동시에** 칸으로 나눠요.

```css
.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 300px));
  justify-content: center;
  gap: 24px;
}
```

- `minmax(260px, 300px)`: 카드 한 장의 폭은 **최소 260px, 최대 300px**.
- `repeat(auto-fit, ...)`: 화면에 **들어가는 만큼 자동으로** 칸을 만들어요.
- 그래서 미디어 쿼리 없이도 데스크톱 3열 → 태블릿 2열 → 모바일 1열로 **알아서** 바뀌어요.
- 최대 폭을 정하고 `justify-content: center`를 넣은 이유는, 필터로 카드가 1장만 남았을 때 화면을 꽉 채우지 않고 가운데에 보기 좋게 놓이게 하려는 거예요.

#### 언제 무엇을 쓸까?

| | Flexbox | Grid |
|---|---|---|
| 방향 | **한 방향** (가로 또는 세로) | **두 방향** (가로와 세로 동시에) |
| 잘 맞는 곳 | 메뉴 줄, 버튼 묶음, 뱃지 목록 | 카드 목록, 사진 갤러리, 전체 페이지 틀 |
| 생각하는 법 | "이것들을 **한 줄로** 늘어놓고 싶다" | "**바둑판 칸**을 만들고 채우고 싶다" |

---

#### 바꿔 쓰면 어떻게 될까?

- **카드를 Flexbox로 만들었다면**: 3장씩 줄을 세우다 마지막 줄에 1장만 남으면, 그 카드가 혼자 늘어나거나 위 줄과 폭이 달라져서 **열이 삐뚤어져요.** Grid는 칸을 먼저 정해 두기 때문에 마지막 줄도 위와 같은 열에 딱 맞아요.
- **Skills 뱃지를 Grid로 만들었다면**: 모든 칸이 같은 폭이라 짧은 `CSS`와 긴 `Git / GitHub`가 똑같은 크기가 돼서 어색해요. Flexbox는 **글자 길이만큼만** 폭을 가져요.

> 한 줄 요약: **내용 크기대로 흘러가게 → Flexbox**, **칸을 먼저 정하고 맞추기 → Grid**

### 8. 반응형과 모바일 퍼스트

**반응형** = 휴대폰, 태블릿, 컴퓨터 어떤 화면에서 봐도 레이아웃이 알맞게 바뀌는 것.

#### 미디어 쿼리

```css
/* 기본 스타일 = 모바일 */
.nav__menu { display: none; }        /* 메뉴는 숨기고 햄버거 버튼으로 */
.about__content { flex-direction: column; }   /* 그림 위, 글 아래 */

/* 화면 폭이 768px 이상이면 (태블릿부터) */
@media (min-width: 768px) {
  .nav__menu { display: flex; }      /* 메뉴를 항상 보여 주고 */
  .hamburger { display: none; }      /* 햄버거 버튼은 숨김 */
  .about__content { flex-direction: row; }    /* 그림 왼쪽, 글 오른쪽 */
}

/* 1024px 이상이면 (데스크톱) */
@media (min-width: 1024px) {
  .hero__title { font-size: 56px; }  /* 제목을 더 크게 */
}
```

#### 모바일 퍼스트란?

- **작은 화면(모바일)을 기본**으로 먼저 만들고, 화면이 커질 때 `min-width`로 **덧붙여** 나가는 방식이에요.
- 그래서 이 프로젝트의 CSS에는 `min-width`만 있고 `max-width` 미디어 쿼리는 없어요.
- 미션 기준인 768px, 1024px 말고도 **480px**(큰 휴대폰: 제목만 조금 크게)과 **1920px**(대형 모니터: 내용 폭을 넓게)을 더해서 화면 크기를 더 세밀하게 맞췄어요.
- 모바일은 화면이 작아서 꼭 필요한 것만 넣게 되고, 휴대폰은 덧씌울 스타일을 덜 읽어도 돼서 가벼워요.

🧪 **직접 해보기**: 브라우저에서 `F12` → `Ctrl + Shift + M`을 누르면 휴대폰 크기로 볼 수 있어요. 창 폭을 넓혔다 좁혔다 하면 768px을 넘는 순간 햄버거 버튼이 메뉴로 바뀌어요.

---

#### 스타일이 덮어써지는 순서

CSS는 **아래에 적힌 규칙이 위의 규칙을 덮어써요.** 그래서 미디어 쿼리를 작은 화면부터 큰 화면 순서로 적으면, 화면이 커질수록 차례로 덮어써져요.

```
Hero 제목 크기
기본          36px   ← 모든 화면
480px 이상    42px   ← 덮어씀
768px 이상    48px   ← 또 덮어씀
1024px 이상   56px   ← 또 덮어씀
1920px 이상   64px   ← 또 덮어씀
```

화면 폭이 800px이면 480px, 768px 규칙까지만 해당돼서 **48px**이 돼요.

**숫자로 본 모바일 퍼스트**: `styles.css`의 CSS 선언 316개 중 미디어 쿼리 안에 있는 건 18개뿐이에요. 작은 휴대폰(480px 미만)은 이 18개를 **아예 적용하지 않고** 기본 298개만 쓰면 돼요.

#### 가볍게 만들기 (성능)

| 파일 | 크기 |
|---|---|
| `index.html` | 약 5KB |
| `css/styles.css` | 약 17KB |
| `js/app.js` | 약 23KB |
| `images/profile.svg` | 약 0.2KB |
| **합계** | 약 46KB (압축하면 약 14KB) |

사진 한 장이 보통 수백 KB이니까, 이 사이트 전체가 **사진 한 장보다 가벼워요.** 가벼운 이유는 이래요.

- **외부 라이브러리·웹 폰트를 하나도 안 써서** 추가로 내려받을 게 없어요.
- 프로필 그림은 **SVG**(글자로 된 그림 파일)라서 아주 작고, 확대해도 안 깨져요.
- JS를 `defer`로 불러와서 **HTML을 먼저 그리고** JS는 나중에 실행해요.
- GitHub API는 **비동기**라서 저장소 목록을 기다리는 동안에도 나머지 화면은 먼저 보여요.

**측정해 보니**: 느린 휴대폰 인터넷 조건(지연 150ms, 다운로드 1.6Mbps, CPU 4배 느리게)에서 첫 화면이 약 **0.62초** 만에 떴어요. 브라우저에서 느린 환경을 흉내 내서 잰 값이라 실제 기기와는 조금 다를 수 있어요.

> 🧪 **직접 해보기**: 사이트에서 `F12` → 위쪽 `>>` → **Lighthouse** → 기기 **모바일** → **페이지 로드 분석**을 누르면 점수와 속도를 직접 잴 수 있어요.

### 9. hover transition 애니메이션

#### hover + transition

```css
.nav__link { transition: color 0.3s; }       /* 글자색이 0.3초 동안 부드럽게 바뀜 */
.nav__link:hover { color: var(--color-primary); }  /* 마우스를 올리면 보라색 */

.btn { transition: transform 0.3s, box-shadow 0.3s; }
.btn:hover {
  transform: translateY(-3px);     /* 위로 3px 살짝 떠오르기 (Y = 세로, - = 위) */
  box-shadow: var(--shadow);       /* 그림자 */
}
```

- **hover**: 마우스를 올려놓았을 때.
- **transition**: 바뀔 때 스르륵 부드럽게. `0.3s`를 `2s`로 바꾸면 아주 느리게 바뀌는 걸 볼 수 있어요.
- **box-shadow**: 카드 아래에 그림자를 넣어 떠 있는 느낌을 줘요.

#### 키프레임 애니메이션

계속 반복되는 움직임은 `@keyframes`로 만들어요.

```css
.spinner { animation: spin 1s linear infinite; }     /* 로딩 스피너: 1초에 한 바퀴, 무한 반복 */
@keyframes spin { to { transform: rotate(360deg); } }

.typing-cursor::after { animation: blink 1s step-end infinite; }   /* 타이핑 커서 깜빡임 */
@keyframes blink { 50% { opacity: 0; } }
```

> 커서가 1초 중 절반은 투명이라서, 스크린샷을 찍는 순간에 따라 커서가 찍히기도 하고 안 찍히기도 했어요. 고장이 아니에요.

#### 배려: prefers-reduced-motion

컴퓨터에서 "움직임 줄이기"를 켠 사람(어지럼증이 있는 사람 등)에게는 스크롤 애니메이션과 타이핑 효과를 보여 주지 않도록 했어요.

---

### 10. JavaScript 기초 문법

#### defer

```html
<script src="js/app.js" defer></script>
```

`<head>`에 JS를 넣으면 HTML보다 먼저 실행돼서, 아직 만들어지지 않은 버튼을 찾다가 실패할 수 있어요. `defer`는 **HTML을 다 읽은 다음에** JS를 실행하게 해 줘요.

#### const와 let (var는 쓰지 않기)

```js
const GITHUB_USERNAME = 'iyeon0654';   // const: 한 번 정하면 바꾸지 않는 값
let theme = getInitialTheme();         // let: 나중에 바뀔 수 있는 값 (상태)
```

- **기본은 `const`**, 값이 바뀌어야 할 때만 `let`.
- 옛날 방식인 `var`는 어디서든 다시 선언되고 범위가 헷갈려서 실수가 많아요. 그래서 안 써요.

#### 화살표 함수

```js
// 예전 방식
function getLanguage(repo) { return repo.language ?? '기타'; }

// 화살표 함수
const getLanguage = (repo) => repo.language ?? '기타';
```

`function` 대신 `=>`(화살표)로 짧게 쓰는 함수예요. 한 줄이면 `return`과 `{ }`도 생략할 수 있어요.

#### 템플릿 리터럴

```js
const url = `https://api.github.com/users/${GITHUB_USERNAME}/repos`;
```

**백틱(`` ` ``)**으로 감싸면 문자열 중간에 `${변수}`로 값을 끼워 넣을 수 있어요. 여러 줄도 그대로 쓸 수 있어서 HTML 카드를 만들 때 썼어요.

#### 구조분해 할당

```js
const { scrollY } = window;                  // window.scrollY를 꺼내서 scrollY라는 이름으로
const { status, repos, filter } = projectsState;   // 한 번에 여러 개 꺼내기
const createProjectCard = ({ name, description, html_url }) => `...`;  // 함수 입구에서 바로 꺼내기
```

객체(여러 값을 담은 상자)에서 **필요한 값만 이름으로 쏙쏙 꺼내는** 문법이에요. `projectsState.status`, `projectsState.repos`라고 매번 길게 안 써도 돼요.

#### ?? (값이 없을 때 대신 쓸 값)

```js
description ?? '설명이 아직 없어요.'
```

왼쪽 값이 없으면(`null`이나 `undefined`) 오른쪽 값을 써요. 저장소 설명을 안 적어 두면 카드에 "설명이 아직 없어요."가 나오는 이유예요.

---

#### app.js는 이렇게 나뉘어 있어요

`app.js`는 주석으로 번호를 붙여 **기능별 구역**으로 나눠 놨어요. 어떤 기능을 공부하거나 고치고 싶으면 그 번호를 찾아가면 돼요.

| 번호 | 구역 | 주요 함수 |
|---|---|---|
| 0 | 설정값 | `GITHUB_USERNAME`, 기준값들, `DEBUG`, `logState()` |
| 1 | 요소 선택 | `querySelector`로 찾아 둔 요소들 |
| 2 | 다크 모드 | `renderTheme()` |
| 3 | 햄버거 메뉴 | `renderMenu()`, `openMenu()`, `closeMenu()` |
| 4 | 부드러운 스크롤 | 앵커 링크 클릭 처리 |
| 5 | 스크롤 이벤트 | `handleScroll()` |
| 6 | 스크롤 애니메이션 | `revealObserver` |
| 7 | Projects (GitHub API) | `fetchProjects()`, `renderProjects()`, `createProjectCard()`, `renderFilters()` |
| 8 | 폼 유효성 검사 | `validateField()`, `renderFieldError()`, `renderFormSuccess()` |
| 9 | 타이핑 효과 | `startTyping()` |

> VS Code에서 `Ctrl + F`로 `renderMenu`처럼 함수 이름을 검색하면 바로 찾아갈 수 있어요.

### 11. DOM 선택과 이벤트

**DOM**은 브라우저가 HTML을 읽어서 만든 **"조작할 수 있는 페이지 모형"**이에요. JS는 이 모형을 고쳐서 화면을 바꿔요.

#### 요소 찾기: querySelector

```js
const hamburger = document.querySelector('.hamburger');          // 이름표가 맞는 것 1개
const sections = document.querySelectorAll('.section');          // 이름표가 맞는 것 전부
const anchorLinks = document.querySelectorAll('a[href^="#"]');  // href가 #으로 시작하는 링크 전부
```

CSS 선택자와 **똑같은 방법**으로 찾아요.

#### 이벤트 연결: addEventListener

```js
hamburger.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen;
  renderMenu();
});
```

"햄버거 버튼이 **클릭**되면, 이 함수를 실행해라."
HTML에 `onclick="..."`을 직접 쓰지 않는 이유:
- HTML(구조)과 JS(동작)를 **각자 파일에 분리**해서 코드가 깔끔해요.
- `요소.onclick = 함수`는 함수를 **하나만** 담아서, 다른 기능을 또 대입하면 **앞의 기능이 지워져요.** `addEventListener`는 여러 개를 등록해도 서로 안 지워요.
- 같은 함수를 두 번 등록해도 한 번만 등록되고, `removeEventListener`로 원하는 것만 뗄 수 있어요.
- ⚠️ 단, 화살표 함수처럼 이름 없는 함수는 매번 새 함수라서, 등록 코드를 여러 번 실행하면 **중복 등록**돼요. 그래서 이벤트는 파일 처음에 **한 번만** 등록하고, 다시 생기는 버튼은 아래의 **이벤트 위임**으로 처리했어요. (자세한 표: [addEventListener를 쓰는 이유](#addeventlistener를-쓰는-이유))

| 이벤트 | 언제 | 이 프로젝트에서 |
|---|---|---|
| `click` | 클릭할 때 | 다크 모드, 햄버거, 메뉴 링크, 맨 위로, 필터, 다시 시도 |
| `submit` | 폼을 제출할 때 | 문의 폼 전체 검사 |
| `input` | 입력칸에 글자를 칠 때마다 | 입력칸 하나씩 검사 |
| `scroll` | 스크롤할 때 | 메뉴 줄 배경, 맨 위로 버튼 |

#### 내용 바꾸기: textContent와 innerHTML

```js
themeToggle.textContent = '☀️';                 // 글자만 넣기
projectsStatus.innerHTML = '<p>로딩 중...</p>';  // HTML 태그까지 넣기
```

- `textContent`: 넣은 걸 **그냥 글자**로 보여 줘요. 안전해요.
- `innerHTML`: 넣은 걸 **HTML로 해석**해서 태그를 만들어요. 편하지만, 바깥에서 온 글(저장소 설명 등)에 태그가 섞여 있으면 위험할 수 있어서 `escapeHTML()`로 특수문자를 바꾼 다음 넣었어요.

#### 클래스 조작: classList

```js
header.classList.add('scrolled');             // 이름표 붙이기
header.classList.remove('scrolled');          // 이름표 떼기
navMenu.classList.toggle('active', isMenuOpen);  // 조건이 참이면 붙이고, 거짓이면 떼기
```

JS는 직접 색을 칠하지 않고 **이름표만 붙였다 뗐다** 해요. 실제 모양은 CSS가 그 이름표(`.scrolled`, `.active`)를 보고 정해요. **역할 분담**이에요.

#### 기본 동작 막기: preventDefault

```js
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();   // 폼을 제출하면 페이지가 새로고침되는 기본 동작을 막음
  ...
});
```

메뉴 링크에서도 "순간 이동"하는 기본 동작을 막고 `scrollIntoView({ behavior: 'smooth' })`로 **부드럽게** 이동시켰어요.

#### 이벤트 해제: removeEventListener

필요할 때만 이벤트를 걸어 두고, 필요 없어지면 떼는 것도 중요해요. 햄버거 메뉴의 **Esc 키로 닫기**는 메뉴가 열려 있을 때만 필요해서, 열 때 붙이고 닫을 때 뗐어요.

```js
document.addEventListener('keydown', handleMenuKeydown);     // 메뉴 열 때
document.removeEventListener('keydown', handleMenuKeydown);  // 메뉴 닫을 때 (같은 함수를 넘겨야 떼어짐)
```

떼려면 붙일 때와 **똑같은 함수**를 넘겨야 해서, 그 자리에서 화살표 함수를 새로 만들지 않고 `handleMenuKeydown`처럼 **이름을 붙인 함수**로 만들어 뒀어요.

#### 이벤트 위임

`다시 시도` 버튼과 필터 버튼은 **나중에 JS가 만드는** 버튼이라 처음에는 없어요. 그래서 항상 있는 **바깥 상자**에 이벤트를 걸고, 실제로 무엇이 눌렸는지 확인해요.

```js
projectsFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');   // 눌린 곳에서 가장 가까운 필터 버튼
  if (!button) return;                                    // 버튼이 아니면 무시
  projectsState.filter = button.dataset.language;
  renderProjects();
});
```

---

### 12. 상태와 렌더링 흐름

이 미션에서 **가장 중요한 개념**이에요. React를 배울 때도 똑같이 쓰여요.

```
 사용자 이벤트  →  상태(state) 변경  →  화면(DOM) 업데이트
  (클릭, 입력)      (변수 값 바꾸기)     (render 함수가 화면을 다시 그림)
```

- **상태(state)**: 지금 화면이 어떤 모습이어야 하는지 기억하는 **변수**예요. 예: `theme = 'dark'`
- **렌더링(render)**: 상태를 보고 화면을 그 모습으로 **맞추는 함수**예요.

#### 예시: 다크 모드

```js
let theme = getInitialTheme();             // ① 상태

const renderTheme = () => {                // ③ 상태 → 화면
  root.classList.toggle('dark', theme === 'dark');   // 클래스 토글
  root.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
};

themeToggle.addEventListener('click', () => {   // ② 이벤트 → 상태 변경
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  renderTheme();
});
```

핵심은 **화면을 직접 여기저기 고치지 않는다**는 거예요. 상태만 바꾸고, 화면은 render 함수가 **상태를 보고** 그려요. 그래서 상태와 화면이 어긋날 일이 없어요.

#### 이 프로젝트의 상태 → 렌더링 흐름 6가지

| 이벤트 | 상태 | 렌더링 함수 | 화면 변화 |
|---|---|---|---|
| 🌙 버튼 클릭 | `theme` | `renderTheme()` | 전체 색, 버튼 아이콘 |
| ☰ 버튼 클릭 | `isMenuOpen` | `renderMenu()` | 모바일 메뉴 열기/닫기, 아이콘 ☰/✕ |
| API 호출 | `projectsState.status` | `renderProjects()` | 로딩 / 카드 / 에러 / 빈 메시지 |
| 폼 입력 | `formErrors` | `renderFieldError()` | 에러 메시지 표시/숨김, 빨간 테두리 |
| 폼 제출 | `isFormSent` | `renderFormSuccess()` | 초록 성공 상자 표시/숨김 |

> 🔍 상태가 언제 바뀌는지 직접 보고 싶으면 `app.js` 맨 위의 `DEBUG`를 `true`로 바꾸고 `F12` → Console을 열어 보세요. 버튼을 누를 때마다 `[state] theme/toggle` 같은 기록이 찍혀요.
| 필터 버튼 클릭 | `projectsState.filter` | `renderProjects()` | 보이는 카드, 선택된 버튼 |

---

#### 상태 바뀌기 전과 후

필터에서 **Python** 버튼을 누르면 이렇게 돼요.

```
[누르기 전]  filter: '전체'   → 화면: 카드 4장, '전체' 버튼 보라색
     ↓ 클릭: projectsState.filter = 'Python'   (상태만 바꿈, 화면은 아직 그대로)
     ↓ renderProjects() 실행                    (상태를 보고 다시 그림)
[누른 후]    filter: 'Python' → 화면: 카드 1장, 'Python' 버튼 보라색
```

저장소 목록(`repos`)은 그대로 두고 **보여 줄 때만 걸러서**, 다시 `전체`를 누르면 GitHub에 다시 물어보지 않아도 4장이 돌아와요.

#### 폼으로 보는 흐름

```
[글자를 칠 때]   input 이벤트 → 그 칸만 검사
                   ├─ 틀림 → 빨간 테두리 + 아래에 빨간 문구
                   └─ 맞음 → 빨간 표시가 사라짐

[Send를 누를 때] submit 이벤트 → 새로고침 막기 → 세 칸 모두 검사
                   ├─ 하나라도 틀림 → 틀린 칸 모두 표시 + 첫 번째 틀린 칸으로 커서 이동
                   └─ 모두 맞음     → 초록 성공 상자 + 입력칸 비우기
```

#### 필요한 것만 다시 그리기

- 상태가 바뀐 **그 기능의 render 함수만** 실행해요. 필터를 눌러도 다크 모드나 메뉴는 다시 그리지 않아요.
- **바뀔 게 없으면 아무것도 안 해요.** 메뉴가 이미 닫혀 있으면 `closeMenu()`는 첫 줄의 `if (!isMenuOpen) return;`에서 바로 끝나요.
- 폼은 글자를 칠 때 **그 칸 하나만**, 제출할 때만 세 칸을 다시 그려요.

#### 상태를 기능별로 나눈 이유

이 프로젝트는 상태를 하나의 큰 상자에 다 넣지 않고 **기능마다 따로** 뒀어요.

| 상태 | 무엇을 기억하나 |
|---|---|
| `theme` | 라이트인지 다크인지 |
| `isMenuOpen` | 모바일 메뉴가 열렸는지 |
| `projectsState` | API 상태, 저장소 목록, 에러 안내, 선택된 필터 (Projects에 필요한 것만 한 객체에) |
| `formErrors` | 칸별 에러 문구 |
| `isFormSent` | 폼 제출에 성공했는지 |

방마다 서랍장을 따로 둔 것과 같아요. **다크 모드를 고쳐도 폼 상태는 건드릴 일이 없고**, 각 render 함수는 자기 서랍만 보면 돼서 짧고 읽기 쉬워요. 규모가 더 커지면 하나로 모으는 방법도 있는데, 그건 나중에 React를 배울 때 자연스럽게 익히게 돼요.

> `app.js` 맨 위 주석에도 이 표가 그대로 있어요.

### 13. 배열 메서드 map filter forEach

**배열** = 여러 값을 순서대로 담은 목록. GitHub API는 저장소 목록을 배열로 줘요.

```js
// filter: 조건에 맞는 것만 남기기 → 다른 사람 저장소를 복사(fork)한 건 빼기
const repos = data.filter((repo) => !repo.fork);

// map: 하나하나를 다른 모양으로 바꾸기 → 저장소 데이터 1개를 카드 HTML 1개로
projectsGrid.innerHTML = repos.map(createProjectCard).join('');

// forEach: 하나씩 돌면서 일 시키기 → 섹션마다 애니메이션 이름표 붙이기
sections.forEach((section) => {
  section.classList.add('reveal');
  revealObserver.observe(section);
});
```

| 메서드 | 결과 | 비유 |
|---|---|---|
| `filter` | 조건에 맞는 것만 담은 **새 배열** | 체로 거르기 |
| `map` | 하나하나 바꾼 **새 배열** (개수 같음) | 공장에서 재료를 제품으로 바꾸기 |
| `forEach` | 결과 없음, **하나씩 일만** 시킴 | 출석 부르기 |

- `join('')`: 카드 HTML 배열을 **하나의 긴 문자열**로 이어 붙여요. 그래야 `innerHTML`에 넣을 수 있어요.
- 반복문(`for`)으로도 할 수 있지만, 이 메서드들을 쓰면 **"무엇을 하려는지"**가 이름에 드러나서 읽기 쉬워요.

---

#### 데이터가 카드가 되기까지

GitHub에서 받은 저장소 목록이 화면의 카드가 되기까지 배열 메서드가 차례로 일해요.

```
GitHub에서 받은 저장소 목록
   ↓ filter  → fork한 저장소 빼기           (받았을 때 한 번만)
   ↓ filter  → 선택한 언어만 남기기          (필터를 누를 때마다)
   ↓ map     → 저장소 하나를 카드 HTML 하나로
   ↓ join    → 카드 HTML들을 한 줄로 이어 붙이기
   ↓ innerHTML → 화면에 넣기
```

공장 컨베이어 벨트처럼 **거르고 → 바꾸고 → 합치고 → 내보내는** 순서예요.

#### 카드 만드는 함수를 따로 둔 이유

저장소 1개를 카드 1장으로 바꾸는 일은 `createProjectCard()` 하나에 모아 뒀어요.

```js
const createProjectCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="project-card">
    <h3 class="project-card__title">${escapeHTML(name)}</h3>
    ...
  </article>
`;
```

- **역할 나누기**: `renderProjects()`는 "**어떤** 카드를 보여 줄지"(상태, 필터)만 정하고, `createProjectCard()`는 "카드가 **어떻게 생겼는지**"만 정해요.
- **고치기 쉬움**: 카드에 별 대신 업데이트 날짜를 넣고 싶으면 이 함수만 고치면 돼요.
- **안전**: 저장소 설명처럼 바깥에서 온 글은 `escapeHTML()`로 `<`, `>` 같은 특수문자를 바꿔서 넣어요. 누가 설명에 `<script>`를 써 둬도 글자로만 보이고 실행되지 않아요.

> React를 배우면 이런 "카드 한 장 만드는 함수"를 **컴포넌트**라고 불러요.

### 14. 비동기 처리와 GitHub API

#### 비동기란?

GitHub 서버에 저장소 목록을 달라고 하면 대답이 오기까지 **시간이 걸려요.** 그동안 페이지가 멈추면 안 되니까, 요청을 보내 놓고 **다른 일을 하다가** 대답이 오면 이어서 처리해요. 카페에서 주문하고 **진동벨**을 받아 자리에 가 있는 것과 같아요.

#### fetch + async/await + try/catch

```js
const fetchProjects = async () => {          // async: 이 함수 안에서 기다릴 일이 있어요
  projectsState.status = 'loading';          // ① 로딩 상태
  renderProjects();

  try {                                      // 일단 시도해 보고
    const response = await fetch(url);       // await: 대답이 올 때까지 기다림 (진동벨)
    if (response.status === 403) throw new Error('RATE_LIMIT');
    if (!response.ok) throw new Error(`HTTP_${response.status}`);

    const data = await response.json();      // 받은 내용을 JS가 쓸 수 있는 모양으로
    const repos = data.filter((repo) => !repo.fork);
    projectsState.repos = repos;
    projectsState.status = repos.length > 0 ? 'success' : 'empty';   // ② 성공 또는 빈 상태
  } catch (error) {                          // 중간에 문제가 생기면 여기로
    projectsState.status = 'error';          // ③ 에러 상태
  }

  renderProjects();                          // 바뀐 상태로 화면 다시 그리기
};
```

| 문법 | 뜻 |
|---|---|
| `fetch(주소)` | 그 주소에 데이터를 달라고 요청 |
| `async` | 이 함수 안에서 `await`를 쓰겠다는 표시 |
| `await` | 대답이 올 때까지 기다렸다가 다음 줄로 |
| `try { } catch { }` | 시도해 보고, 실패하면 catch에서 처리 (프로그램이 멈추지 않게) |
| `throw new Error()` | 일부러 실패를 일으켜 catch로 보내기 |

#### 4가지 상태별 화면

| 상태 | 화면 |
|---|---|
| `loading` | 빙글빙글 스피너 + "로딩 중..." |
| `success` | 저장소 카드 목록 + 필터 버튼 |
| `empty` | "표시할 프로젝트가 없습니다." |
| `error` | "프로젝트를 불러올 수 없습니다." + 다시 시도 버튼 |

#### 레이트 리밋 (요청 한도)

로그인 없이 GitHub API를 쓰면 **한 시간에 60번**까지만 요청할 수 있어요. 넘으면 서버가 **403**이라는 응답을 줘요. 이때 응답에 함께 오는 `X-RateLimit-Reset`(한도가 풀리는 시각)을 읽어서 "오후 12:26 이후에 다시 시도해 주세요"처럼 알려 줘요. 그래서 짧은 시간에 새로고침을 너무 많이 하면 안 돼요.

#### 실패 원인 나눠서 알려 주기

"불러올 수 없습니다"만 보여 주면 사용자는 뭘 해야 할지 몰라요. 그래서 원인을 나눠서 두 번째 줄에 해결 방법을 알려 줘요.

| 원인 | 알아내는 방법 |
|---|---|
| 요청 한도 초과 | 응답 코드 403, 429 |
| 시간 초과 | 8초가 지나면 `AbortController`로 요청을 취소 → `AbortError` |
| 인터넷 문제 | `navigator.onLine`이 false이거나 `fetch`가 `TypeError`로 실패 |
| 사용자 없음 | 응답 코드 404 |
| 서버 문제 | 응답 코드 500번대 |

`AbortController`는 요청에 달아 두는 **취소 버튼**이에요. `setTimeout`으로 8초 타이머를 걸어 두고, 시간이 다 되면 취소 버튼을 눌러서 하염없이 기다리지 않게 해요.

```js
const fetchWithTimeout = async (url, timeout) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);  // 8초 뒤에 취소 버튼 누르기 예약

  try {
    return await fetch(url, { signal: controller.signal });     // 요청에 취소 버튼 달기
  } finally {
    clearTimeout(timer);   // 응답이 왔든 실패했든 예약해 둔 타이머는 꼭 지우기
  }
};
```

- `try { } finally { }`의 **finally**는 성공하든 실패하든 **마지막에 반드시 실행**되는 부분이에요.
- 응답이 2초 만에 왔는데 타이머를 안 지우면, 6초 뒤에 이미 끝난 요청을 쓸데없이 취소하려고 해요. 그래서 `clearTimeout`으로 **예약을 취소**해요. 알람을 맞춰 놨다가 먼저 일어나면 알람을 끄는 것과 같아요.

---

#### 응답을 처리하는 순서

`fetchProjects()`는 이 순서로 일해요.

1. 상태를 **로딩**으로 바꾸고 스피너를 보여 줘요.
2. 인터넷이 끊겨 있으면 물어보지도 않고 바로 **에러**로 가요.
3. GitHub에 요청을 보내고 **최대 8초** 기다려요.
4. 응답 코드를 확인해요: **403(한도 초과) → 404(사용자 없음) → 500번대(서버 문제)** 순서로요.
5. 문제가 없으면 받은 내용을 JS가 쓸 수 있는 모양(`json`)으로 바꿔요.
6. fork한 저장소를 빼고, 남은 게 있으면 **성공**, 하나도 없으면 **빈 상태**로 바꿔요.
7. 중간에 하나라도 실패하면 `catch`로 가서 원인을 정하고 **에러**로 바꿔요.
8. 마지막에 `renderProjects()`가 바뀐 상태를 보고 화면을 그려요.

> 핵심은 **어떤 길로 가든 마지막엔 꼭 상태를 정하고 render 함수를 부른다**는 거예요. 그래서 로딩 화면에서 멈춰 버리는 일이 없어요.

### 15. 그 밖의 기능들

#### localStorage: 브라우저에 메모 남기기

```js
localStorage.setItem('theme', 'dark');      // 저장
localStorage.getItem('theme');              // 꺼내기 → 'dark'
```

새로고침하거나 브라우저를 껐다 켜도 남아 있어요. 다크 모드 설정이 유지되는 이유예요.
**사이트 주소마다 따로** 저장돼서, Live Server(`127.0.0.1`)와 배포 사이트(`github.io`)의 다크 모드 설정은 서로 달라요.

#### 시스템 다크 모드 감지 (보너스)

```js
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
```

저장된 설정이 없는 첫 방문이면, 컴퓨터가 다크 모드인지 보고 그대로 따라가요. 우선순위는 **① 버튼으로 직접 고른 값 → ② 컴퓨터 설정 → ③ 라이트 모드**예요.

```js
systemDarkQuery.addEventListener('change', (event) => {
  if (localStorage.getItem(THEME_STORAGE_KEY)) return;  // 직접 고른 적이 있으면 그걸 우선
  theme = event.matches ? 'dark' : 'light';
  renderTheme();
});
```

`matchMedia(...)`에도 `addEventListener`를 걸 수 있어서, 페이지를 켜 둔 채로 컴퓨터를 다크 모드로 바꾸면 **새로고침 없이 바로** 따라 바뀌어요.

#### Intersection Observer: 스크롤 애니메이션

```js
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;          // 아직 화면에 안 보이면 패스
    target.classList.add('visible');      // 보이면 나타나기
    observer.unobserve(target);           // 한 번 나타났으면 더는 안 지켜봄
  });
}, { threshold: 0.2 });                   // 20% 이상 보이면
```

섹션을 **지켜보다가** 화면에 20% 이상 들어오면 `.visible` 이름표를 붙여요. CSS는 `.reveal`(투명 + 아래로 40px)에서 `.visible`(선명 + 제자리)로 스르륵 바꿔요.
> 그래서 "전체 페이지 캡처"를 할 때 먼저 끝까지 스크롤하지 않으면 아래 섹션이 투명하게 찍혔어요.

#### 스크롤 이벤트와 기준값

```js
const handleScroll = () => {
  const { scrollY } = window;              // 지금 몇 px 내려왔는지
  if (scrollY >= 60) header.classList.add('scrolled');    // 60px 이상: 메뉴 줄 배경
  else header.classList.remove('scrolled');
  scrollTopBtn.classList.toggle('show', scrollY >= 300);  // 300px 이상: 맨 위로 버튼
};
```

#### 타이핑 효과 (보너스)

```js
const chars = Array.from(heroDesc.textContent.trim());   // 문장을 글자 하나하나로
let index = 0;                                           // 상태: 보여 준 글자 수

const typeNext = () => {
  index += 1;
  heroDesc.textContent = chars.slice(0, index).join(''); // 앞에서부터 index개만 보여 주기
  if (index < chars.length) setTimeout(typeNext, 80);    // 80ms 뒤에 다음 글자
};
```

`setTimeout(함수, 시간)`은 "**이 시간 뒤에** 이 함수를 실행해라"예요. 자기 자신을 계속 예약하면서 한 글자씩 늘려 가요. 이것도 "글자 수 상태 → 화면" 흐름이에요.

#### 언어별 필터 (보너스)

```js
const languages = ['전체', ...new Set(repos.map(getLanguage))];
```

- `repos.map(getLanguage)`: 저장소마다 언어만 뽑기 → `['HTML', 'Python', 'HTML', '기타']`
- `new Set(...)`: **중복 제거** → `HTML, Python, 기타`
- `...`(펼치기): Set을 배열 안에 풀어 넣기 → `['전체', 'HTML', 'Python', '기타']`

필터 버튼은 이렇게 **내 저장소 언어를 보고 자동으로** 만들어져요. GitHub가 저장소의 대표 언어를 바꾸면(예: HTML → CSS) 버튼도 알아서 바뀌어요.

---

### 16. Git과 GitHub

| | Git | GitHub |
|---|---|---|
| 정체 | 내 컴퓨터의 **기록 프로그램** | 인터넷의 **저장소 보관소** |
| 비유 | 게임의 세이브 기능 | 세이브 파일을 올려 두는 클라우드 |

#### 자주 쓴 명령어

| 명령어 | 뜻 |
|---|---|
| `git clone 주소 "폴더이름"` | GitHub 저장소를 내 컴퓨터로 **복제** (컴퓨터를 바꿨을 때) |
| `git status` | 지금 무엇이 바뀌었는지 확인 |
| `git add .` | 바뀐 파일 **전부**를 저장할 목록에 담기 (`.` = 전부) |
| `git commit -m "메모"` | 담은 것을 **세이브**하고 메모 붙이기 |
| `git push` | 세이브한 것을 **GitHub에 올리기** (처음 한 번은 `-u origin main`) |
| `git log --oneline` | 지금까지의 세이브 목록 |
| `git remote -v` | 이 폴더가 어느 GitHub 저장소와 연결돼 있는지 |
| `git commit --allow-empty -m "..."` | 파일 변화 없이 빈 커밋 (배포를 다시 시작시킬 때 썼음) |

#### 작업 흐름

```
코드 수정 → 저장(Ctrl+S) → 브라우저로 확인 → git add . → git commit -m "..." → git push
```

한 단계가 끝날 때마다 커밋해 두면, 문제가 생겨도 그 시점으로 돌아갈 수 있고 컴퓨터가 초기화돼도 GitHub에 남아 있어요. 실제로 컴퓨터가 바뀌어도 `git clone` 한 번으로 다시 가져올 수 있었어요.

#### 처음 한 번 하는 설정

```bash
git config --global user.name "iyeon0654"
git config --global user.email "351357684+iyeon0654@users.noreply.github.com"
```

- 커밋마다 "누가 했는지"가 기록돼요. 그래서 이름과 이메일을 등록해야 해요.
- 실제 이메일이 공개되지 않도록 GitHub가 주는 **가상 이메일(noreply)**을 썼어요. GitHub **Settings → Emails → Keep my email addresses private**에서 확인할 수 있어요.
- 새 컴퓨터에서 처음 `git push`를 하면 GitHub 로그인 창이 떠요. 크롬에 로그인돼 있으면 **Authorize**만 누르면 되고, 한 번 하면 기억해요.

---

### 17. GitHub Pages 배포

**배포** = 내 컴퓨터에만 있던 사이트를 **누구나 주소로 들어올 수 있게** 인터넷에 올리는 것.

#### 처음 켜는 법

저장소 **Settings → Pages → Branch: `main`, 폴더: `/ (root)` → Save**.
그다음부터는 `git push`할 때마다 **Actions** 탭에서 `pages build and deployment`가 자동으로 실행되고, 1~2분 뒤 사이트에 반영돼요.

#### Actions 탭 읽는 법

| 표시 | 뜻 |
|---|---|
| 🟡 In progress | 배포 중 |
| 🟤 Queued | 줄 서서 기다리는 중 (아직 시작 안 함) |
| ✅ | 배포 성공 |
| ❌ | 실패 → 클릭해서 빨간 X가 붙은 단계의 빨간 글씨 확인 |

#### 우리가 겪은 배포 문제와 해결

1. 배포 하나(#6)가 **대기열에 멈춰서** 10분 넘게 진행이 안 됐어요.
2. 새로 push한 배포(#7)는 `Deployment request failed ... due to in progress deployment`(**이전 배포가 진행 중이라 새 배포를 못 함**) 오류로 실패했어요. 멈춘 #6이 길을 막고 있었던 거예요.
3. 멈춘 작업은 취소도 안 됐어요. (`Cannot cancel a workflow run that is not in progress`)
4. **해결**: Settings → Pages에서 Branch를 **`None`으로 바꿔 Save → 다시 `main`으로 Save**. 그랬더니 새 배포(#8)가 바로 실행돼서 37초 만에 성공했어요.

> 같은 일이 생기면: ① GitHub 상태 페이지(`githubstatus.com`)에서 Actions, Pages가 정상인지 확인 → ② 정상인데 계속 멈춰 있으면 Pages 설정을 껐다 켜기. 껐다 켜는 동안 사이트가 잠깐 안 열릴 수 있어요.

#### 배포했는데 예전 화면이 보일 때

- **push를 했는지** 먼저 확인하세요. `github.io` 주소는 **GitHub에 올라간 코드**를 보여 줘요. 커밋만 하고 push를 안 하면 예전 버전이 나와요.
- 브라우저가 예전 파일을 기억하고 있을 수 있어요. **`Ctrl + Shift + R`**(강력 새로고침)을 누르거나 **시크릿 창**(`Ctrl + Shift + N`)으로 열어 보세요.
- 반면 **Live Server**(`127.0.0.1:5500`)는 내 컴퓨터 파일을 바로 보여 줘서 push 전에도 바로 바뀌어요.

---

### 18. 개발 환경과 자주 겪은 문제

#### 개발 환경

- **VS Code**: 코드를 쓰는 프로그램. 가운데가 **편집기**, 아래가 **터미널**이에요.
- **Live Server** (Ritwick Dey): HTML을 브라우저에 띄우고, 저장할 때마다 자동으로 새로고침해 줘요. 오른쪽 아래 **Go Live**로 실행해요.
- **터미널 (bash)**: `git`, `cd` 같은 **명령어를 실행**하는 곳. 코드를 적는 곳이 아니에요.

#### 문제 해결 모음

| 겪은 문제 | 원인 | 해결 |
|---|---|---|
| `bash git --version` → `cannot execute binary file` | 문서의 코드 상자 위 `bash`는 "bash 코드예요"라는 **표시**인데 명령어로 같이 쳤음 | `bash`를 빼고 `git --version`만 입력 |
| CSS를 쳤더니 `syntax error near unexpected token` | CSS를 **터미널**에 입력함 | CSS는 **편집기에서 `styles.css` 파일 안에** 적고 `Ctrl + S` |
| CSS를 고쳤는데 화면이 그대로 | `width`를 `widih`로 **오타** | 철자 확인. CSS는 틀린 단어를 조용히 무시함 |
| 몇 줄이 동작하지 않음 | 설명용 `← 추가` 글자까지 붙여 넣음 | 메모는 `/* 주석 */`으로 |
| 터미널에서 `Ctrl + V`가 안 됨 | 터미널은 붙여넣기 키가 다름 | **`Ctrl + Shift + V`** (복사는 `Ctrl + Shift + C`) |
| `git add .` 후 `LF will be replaced by CRLF` 경고 | 줄바꿈 표시 방식이 운영체제마다 다름 (맥·리눅스 LF, 윈도우 CRLF) | **오류가 아니라 경고.** 그대로 진행 |
| `fatal: User cancelled dialog.`, 터미널이 멈춘 듯함 | push할 때 뜬 GitHub 로그인 창이 취소됨 | `Esc`로 Username 칸을 닫고 다시 push → 뜨는 창에서 **허용** → 크롬에서 **Authorize** |
| `cd -mission1-1` → `invalid option` | 이름이 `-`로 시작하면 명령어 옵션으로 오해함 | `cd ./-mission1-1`처럼 앞에 `./` 붙이기 |
| 폴더 이름에 띄어쓰기 | 띄어쓰기를 단어 구분으로 읽음 | `"본과정 미션 1-1"`처럼 **큰따옴표**로 감싸기 (또는 Tab 자동완성) |
| GitHub 저장소 이름이 `-mission1-1`이 됨 | 저장소 이름에 한글·띄어쓰기를 쓰면 `-`로 바뀜 | 저장소 이름은 **영어**로. 내 컴퓨터 폴더 이름은 clone할 때 따로 정할 수 있음 |
| 전체 페이지 캡처에서 아래 섹션이 비어 보임 | 스크롤해야 나타나는 애니메이션 | **맨 아래까지 스크롤 → ↑로 맨 위 → 캡처** |
| 캡처 중간에 메뉴 줄이 끼어 있음 | 메뉴 줄이 스크롤을 따라오는 `sticky` | 맨 위로 돌아온 다음 캡처 |
| 데스크톱으로 찍었는데 모바일 화면이 찍힘 | 휴대폰 모드(`Ctrl + Shift + M`)가 켜져 있었음 | 한 번 더 눌러 끄고 찍기 |
| 캡처에 타이핑 커서가 안 찍힘 | 커서가 깜빡여서 사라진 순간에 찍힘 | 고장 아님. 다시 찍으면 반반 확률 |
| Projects 필터에 `CSS`가 새로 생김 | GitHub가 저장소 대표 언어를 다시 정함 | 정상 동작. 필터는 자동으로 만들어짐 |

#### Docker 설치 문제 (같은 날 겪은 일)

컴퓨터 초기화 후 Docker Desktop을 설치했더니 `Enable-WindowsOptionalFeature -Online -FeatureName VirtualMachinePlatform`을 실행하라는 안내가 나왔어요. Docker는 **WSL2(윈도우 안의 리눅스)**가 필요해서 윈도우 기능을 켜야 해요.

1. **PowerShell을 관리자 권한으로** 실행
2. 아래 두 줄 실행 후 **재시작**
   ```powershell
   Enable-WindowsOptionalFeature -Online -FeatureName VirtualMachinePlatform -All
   Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Windows-Subsystem-Linux -All
   ```
3. `wsl --update` 실행 후 Docker 다시 실행
4. 그래도 안 되면 작업 관리자 → 성능 → CPU에서 **가상화: 사용**인지 확인 (아니면 BIOS에서 켜기)

---

### 19. 과제 목표 설명 연습

미션의 "과제 목표"는 **스스로 설명할 수 있어야** 하는 내용이에요. 아래 질문에 먼저 소리 내어 답해 보고, 그다음 예시 답과 비교해 보세요.

<details>
<summary><b>Q1. 시맨틱 태그를 왜 쓰고, 어떤 기준으로 구조를 설계했나요?</b></summary>

시맨틱 태그는 이름만 봐도 역할을 알 수 있는 태그예요. 코드를 읽는 사람이 구조를 바로 이해할 수 있고, 스크린리더와 검색엔진도 어디가 메뉴고 어디가 본문인지 알 수 있어요.

구조는 방문자가 위에서 아래로 읽는 순서대로 "인사(Hero) → 소개(About) → 실력(Skills) → 결과물(Projects) → 연락(Contact)"으로 짰어요. 주제가 바뀔 때마다 `<section>`으로 나눴고, 메뉴는 `<header>`와 `<nav>`, 본문 전체는 `<main>`, 바닥글은 `<footer>`로 감쌌어요. 프로젝트 카드는 하나만 떼어 놔도 의미가 있어서 `<article>`을 썼어요.

📍 내 코드: `index.html` 전체
</details>

<details>
<summary><b>Q2. Flexbox와 Grid의 차이, 언제 무엇을 쓰나요?</b></summary>

Flexbox는 내용물을 **한 방향**(가로 또는 세로)으로 줄 세울 때 써요. 그래서 로고·메뉴·버튼이 한 줄로 놓이는 메뉴 줄, 버튼 두 개, 뱃지 목록에 썼어요.

Grid는 **가로와 세로를 동시에** 칸으로 나눌 때 써요. 프로젝트 카드처럼 여러 줄, 여러 칸으로 배치해야 하는 곳에 썼어요. `repeat(auto-fit, minmax(260px, 300px))`로 화면 폭에 따라 3열, 2열, 1열이 자동으로 바뀌게 했어요.

📍 내 코드: `styles.css`의 `.nav`, `.skills__list` (Flexbox), `.projects__grid` (Grid)
</details>

<details>
<summary><b>Q3. querySelector로 DOM을 선택하고 addEventListener로 이벤트를 연결하는 흐름은?</b></summary>

먼저 `document.querySelector('.hamburger')`처럼 CSS 선택자로 조작할 요소를 찾아서 변수에 담아요. 그다음 `hamburger.addEventListener('click', 함수)`로 "이 요소가 클릭되면 이 함수를 실행해라"라고 연결해요. 함수 안에서는 상태를 바꾸고, 화면을 다시 그리는 함수를 불러요.

HTML에 `onclick`을 쓰지 않은 이유는 구조(HTML)와 동작(JS)을 분리하고, 여러 기능을 서로 덮어쓰지 않고 등록할 수 있어서예요. `onclick`은 하나만 담을 수 있어서 기능을 추가하면 앞의 기능이 사라지거든요. 또 이벤트는 파일 처음에 한 번만 등록하고, 다시 그려지는 버튼은 바깥 상자에 거는 이벤트 위임으로 처리해서 **중복 등록**을 막았어요.

📍 내 코드: `app.js`의 1번(요소 선택), 3번(햄버거 메뉴)
</details>

<details>
<summary><b>Q4. 화살표 함수, 구조분해 할당, map과 filter는 왜 필요하고 어떻게 썼나요?</b></summary>

- **화살표 함수**: 함수를 짧게 쓸 수 있어서 이벤트나 배열 메서드 안에 넣기 편해요. 예: `(repo) => !repo.fork`
- **구조분해 할당**: 객체에서 필요한 값만 이름으로 꺼내요. `const { status, repos } = projectsState`처럼 쓰면 매번 `projectsState.`를 안 붙여도 돼요.
- **filter**: 저장소 목록에서 fork한 것을 빼거나, 선택한 언어의 저장소만 남길 때 썼어요.
- **map**: 저장소 데이터 하나하나를 카드 HTML로 바꿀 때 썼어요.

이런 문법을 쓰면 코드가 짧아지고, `filter`처럼 이름에 "무엇을 하려는지"가 드러나서 읽기 쉬워요.

📍 내 코드: `app.js`의 7번(Projects)
</details>

<details>
<summary><b>Q5. fetch와 async/await로 데이터를 가져오고, 상태를 화면에 어떻게 표현했나요?</b></summary>

`fetch`로 GitHub API에 저장소 목록을 요청해요. 대답이 오기까지 시간이 걸리니까 `async` 함수 안에서 `await`로 기다려요. 문제가 생겨도 페이지가 멈추지 않게 `try/catch`로 감쌌어요.

요청을 시작할 때 상태를 `loading`으로 바꿔서 스피너를 보여 주고, 성공하면 `success`(카드 목록), 저장소가 없으면 `empty`("표시할 프로젝트가 없습니다"), 실패하면 `error`("프로젝트를 불러올 수 없습니다" + 다시 시도 버튼)로 바꿔요. 화면은 `renderProjects()`가 이 상태를 보고 그려요. 요청 한도를 넘어서 403이 오면 그 안내도 덧붙였어요.

📍 내 코드: `app.js`의 `fetchProjects`, `renderProjects`
</details>

<details>
<summary><b>Q6. 하나의 기능에서 이벤트 → 상태 변경 → DOM 업데이트가 어떻게 연결되나요?</b></summary>

다크 모드로 설명하면, 사용자가 🌙 버튼을 **클릭(이벤트)**하면 `theme` 변수를 `'dark'`로 **바꾸고(상태 변경)** 로컬스토리지에 저장해요. 그다음 `renderTheme()`가 `theme` 값을 보고 `classList.toggle('dark', isDark)`로 `<html>`에 `.dark` 클래스를 붙이고(`data-theme`도 함께 기록) 버튼 아이콘을 ☀️로 바꿔요(**DOM 업데이트**). 그러면 CSS 변수 값이 다크 모드용으로 바뀌면서 전체 색이 바뀌어요.

중요한 건 화면을 직접 여기저기 고치지 않고, **상태만 바꾸면 render 함수가 상태에 맞게 화면을 그린다**는 거예요. 이게 React의 상태-렌더링 흐름의 기초예요.

📍 내 코드: `app.js`의 2번(다크 모드)
</details>
