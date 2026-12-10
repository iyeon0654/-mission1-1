# 이아연 포트폴리오 - 나를 소개하는 웹페이지

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

## 🔗 배포 URL

https://iyeon0654.github.io/-mission1-1/

## 🛠 사용 기술

- HTML5 (시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, animation)
- JavaScript ES6+ (const/let, 화살표 함수, 템플릿 리터럴, 구조분해 할당, map/filter/forEach, fetch, async/await)
- GitHub REST API, GitHub Pages
- 개발 환경: VS Code + Live Server

## 📁 폴더 구조

```
├── index.html          메인 페이지
├── css/
│   └── style.css       스타일시트
├── js/
│   └── main.js         JavaScript
├── images/             이미지 파일 (프로필, 스크린샷)
└── README.md
```

## ✨ 주요 기능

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

## ⚙️ 기준값

| 항목 | 값 |
|---|---|
| 스크롤 탑 버튼 표시 | 스크롤 **300px** 이상 |
| 네비게이션 배경 변경 | 스크롤 **60px** 이상 |
| 스크롤 애니메이션 임계값 (threshold) | **0.2** (섹션의 20%가 보일 때) |

## 🔄 상태 → 렌더링 흐름

1. **다크 모드**: 토글 클릭 → `theme` 상태 변경 → `<html data-theme>` 변경 → CSS 변수 값이 바뀌며 전체 색상 변경
2. **API 호출**: 요청 시작 → `loading` / `success` / `empty` / `error` 상태 변경 → Projects 섹션 렌더링 변경
3. **폼 입력**: 입력 → `formErrors` 상태 변경 → 에러 메시지 표시 / 숨김
4. **햄버거 메뉴**: 클릭 → `isMenuOpen` 상태 변경 → 메뉴 표시 / 숨김

## 📡 GitHub API 상태별 화면

- 로딩 중: 스피너 + "로딩 중..."
- 성공: 저장소 카드 목록
- 에러: "프로젝트를 불러올 수 없습니다" + 다시 시도 버튼 (요청 한도 초과로 403 응답이 오면 안내 문구 추가)
- 빈 데이터: "표시할 프로젝트가 없습니다"

> 인증 없이 호출하므로 시간당 60회 제한이 있습니다.

## 📸 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱](images/screenshots/desktop.png) | ![모바일](images/screenshots/mobile.png) | ![다크 모드](images/screenshots/dark.png) |

## 📝 참고

- 문의 폼은 유효성 검사와 성공 메시지 표시까지 구현했으며, 실제 이메일 전송은 하지 않습니다.
- 시스템 설정이 다크 모드이면 처음 방문할 때 다크 모드로 시작합니다. (`prefers-color-scheme`)
