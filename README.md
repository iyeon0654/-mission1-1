# 이아연 포트폴리오 - 나를 소개하는 웹페이지

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

## 목차

1. [배포 URL](#배포-url)
2. [스크린샷](#스크린샷)
3. [사용 기술](#사용-기술)
4. [폴더 구조](#폴더-구조)
5. [주요 기능](#주요-기능)
6. [기준값](#기준값)
7. [상태와 렌더링 흐름](#상태와-렌더링-흐름)
8. [GitHub API 상태별 화면](#github-api-상태별-화면)
9. [미션 체크리스트](#미션-체크리스트)
10. [참고](#참고)

## 배포 URL

https://iyeon0654.github.io/-mission1-1/

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱](images/screenshots/desktop.png) | ![모바일](images/screenshots/mobile.png) | ![다크 모드](images/screenshots/dark.png) |

## 사용 기술

- HTML5 (시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, animation)
- JavaScript ES6+ (const/let, 화살표 함수, 템플릿 리터럴, 구조분해 할당, map/filter/forEach, fetch, async/await)
- GitHub REST API, GitHub Pages
- 개발 환경: VS Code + Live Server

## 폴더 구조

```
├── index.html          메인 페이지
├── css/
│   └── style.css       스타일시트
├── js/
│   └── main.js         JavaScript
├── images/             이미지 파일 (프로필, 스크린샷)
└── README.md
```

## 주요 기능

| 기능 | 설명 |
|---|---|
| 반응형 레이아웃 | 모바일 퍼스트, 브레이크포인트 768px(태블릿) / 1024px(데스크톱) |
| 햄버거 메뉴 | 768px 미만에서 메뉴를 숨기고 햄버거 버튼으로 열고 닫기 (`classList.toggle('active')`) |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 부드럽게 이동 |
| 스크롤 탑 버튼 | 일정 거리 이상 스크롤하면 나타나고, 클릭 시 맨 위로 이동 |
| 네비게이션 스타일 변경 | 일정 거리 이상 스크롤하면 네비게이션 배경색 변경 |
| 다크 모드 | 토글 버튼으로 전환, 로컬스토리지에 저장되어 새로고침 후에도 유지 |
| 스크롤 애니메이션 | Intersection Observer로 섹션이 보일 때 나타나는 효과 |
| GitHub 프로젝트 | GitHub API로 저장소 목록을 불러와 카드로 렌더링 (fork 저장소 제외) |
| 폼 유효성 검사 | 빈 값 / 이메일 형식 검사, 입력칸 아래 에러 메시지, 제출 시 성공 메시지 |
| 언어별 필터 (보너스) | 저장소 언어로 필터 버튼을 자동 생성, 클릭하면 해당 언어 프로젝트만 표시 (`array.filter()`) |
| 타이핑 효과 (보너스) | Hero 소개 문장이 타자기처럼 한 글자씩 나타남 |
| 시스템 다크 모드 감지 (보너스) | 처음 방문 시 `prefers-color-scheme`으로 시스템 설정을 따라감 |

## 기준값

| 항목 | 값 |
|---|---|
| 스크롤 탑 버튼 표시 | 스크롤 **300px** 이상 |
| 네비게이션 배경 변경 | 스크롤 **60px** 이상 |
| 스크롤 애니메이션 임계값 (threshold) | **0.2** (섹션의 20%가 보일 때) |
| 타이핑 속도 | 한 글자당 **80ms** |

## 상태와 렌더링 흐름

1. **다크 모드**: 토글 클릭 → `theme` 상태 변경 → `<html data-theme>` 변경 → CSS 변수 값이 바뀌며 전체 색상 변경
2. **API 호출**: 요청 시작 → `loading` / `success` / `empty` / `error` 상태 변경 → Projects 섹션 렌더링 변경
3. **폼 입력**: 입력 → `formErrors` 상태 변경 → 에러 메시지 표시 / 숨김
4. **햄버거 메뉴**: 클릭 → `isMenuOpen` 상태 변경 → 메뉴 표시 / 숨김
5. **필터 버튼**: 클릭 → `filter` 상태 변경 → 프로젝트 목록 변경

## GitHub API 상태별 화면

- 로딩 중: 스피너 + "로딩 중..."
- 성공: 저장소 카드 목록
- 에러: "프로젝트를 불러올 수 없습니다" + 다시 시도 버튼 (요청 한도 초과로 403 응답이 오면 안내 문구 추가)
- 빈 데이터: "표시할 프로젝트가 없습니다"

> 인증 없이 호출하므로 시간당 60회 제한이 있습니다.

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
- [x] 외부 스타일시트(`css/style.css`) 사용
- [x] CSS 변수(`:root`)로 색상, 폰트, 간격 정의
- [x] 다크 모드용 CSS 변수 별도 정의 (`[data-theme="dark"]`)
- [x] 네비게이션: Flexbox (로고 왼쪽, 메뉴 오른쪽)
- [x] Projects 카드: Grid (`auto-fit`, `minmax`)
- [x] 모바일 퍼스트, 브레이크포인트 768px / 1024px
- [x] 모바일에서 네비게이션 숨김 + 햄버거 버튼 표시
- [x] 버튼, 카드에 hover 효과 + transition
- [x] 카드에 box-shadow

### 4. JavaScript 기초 (DOM & 이벤트)
- [x] JavaScript 파일을 `defer` 속성으로 연결
- [x] `var` 대신 `const`, `let`만 사용
- [x] `onclick` 속성 없이 `addEventListener`로 이벤트 연결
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
- [x] 다크 모드 + 로컬스토리지 저장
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
- [x] 시스템 다크 모드 감지 (`prefers-color-scheme`)

## 참고

- 문의 폼은 유효성 검사와 성공 메시지 표시까지 구현했으며, 실제 이메일 전송은 하지 않습니다.
- 시스템 설정이 다크 모드이면 처음 방문할 때 다크 모드로 시작합니다. (`prefers-color-scheme`)
- 움직임 줄이기 설정을 켠 사용자에게는 타이핑 효과와 스크롤 애니메이션을 보여 주지 않습니다. (`prefers-reduced-motion`)
