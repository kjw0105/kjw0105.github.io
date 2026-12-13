# JINWOO KIM Portfolio v2

취업용 GitHub Pages 정적 포트폴리오입니다.

## 구성
- `index.html`: 소개와 대표 프로젝트 4개를 보여주는 Home
- `about/index.html`: 학력, 자기소개, 관심 분야
- `experience/index.html`: 경험 타임라인
- `education/index.html`: 기존 주소 호환용 페이지 (상단 메뉴에는 표시하지 않음)
- `projects/index.html`: 대표 프로젝트와 기존 프로젝트를 포함한 전체 7개 목록
- `projects/*.html`: 프로젝트별 상세 사례 페이지
- `activities/index.html`: 프로그램 및 연구 활동
- `contact/index.html`: 연락처
- `style.css`: 반응형 디자인
- `script.js`: 모바일 메뉴 동작
- `assets/favicon.svg`: 사이트 아이콘

## 연락처
Email과 GitHub 링크는 `index.html`과 `contact/index.html`에서 수정할 수 있습니다. LinkedIn은 유효성을 확인할 수 없어 제외했습니다.

## Navigation URL
상단 메뉴는 모든 페이지에서 Home의 소개·프로젝트·경험·연락처 섹션과 `activities/`로 연결됩니다. 학력 내용은 소개에 통합했고 기존 `education/` 주소도 유지합니다. 프로젝트 상세 페이지는 `projects/` 아래의 개별 HTML 파일입니다.

Home 링크는 GitHub Pages 사용자 사이트 `https://kjw0105.github.io/` 기준으로 `/`를 사용합니다. `/index.html` 직접 접속 시 Home의 인라인 스크립트가 새로고침 없이 주소를 `/`로 정리합니다.

## 프로젝트 상세 구조
핵심 프로젝트 상세 페이지는 배경, 문제, 직접 역할, 접근 방법, 결과, 검증 범위와 배운 점을 프로젝트 특성에 맞게 구성합니다. Home에는 자율비행 AI 검증, RO 공정 최적화, 제조 진동 분류, 산업안전 문서 검증을 노출합니다. 기존 방산 전략, 온라인 담론 분석, Mood of Music 사례도 전체 목록에 유지합니다.

## GitHub Pages 배포
기존 `kjw0105.github.io` 저장소의 루트에 정적 파일을 두는 구조입니다. 별도 빌드 과정은 없습니다. 검수가 끝나기 전에는 커밋·푸시하지 않습니다.

## 확인이 필요한 자료
- 자율비행 TTFF Seed 42 단일 실행 외 추가 시드·환경의 반복 검증 자료
- 산업안전 프로젝트에서 직접 구현한 모듈 범위와 서비스 화면 원본
- 공개 가능한 이력서 PDF

## 2026-12-13 개선 및 확인 필요

- 홈 대표 사례를 자율비행 AI 검증, RO 최적화, 제조 진동 분류, 산업안전 문서 검증으로 구성했습니다. 기존 방산 전략, 온라인 담론 분석, Mood of Music 페이지는 유지했습니다.
- 안전 문서 검증 사례는 `kjw0105/ai_x`의 공개 README와 코드에서 확인한 범위로 작성했습니다. 개인 기여도 50%와 ChatGPT를 통한 검증 방식 비교·분석을 표기하고, 직접 구현 모듈과 현장 성능은 확인 전입니다.
- 기존 `/#activities` 메뉴의 깨진 앵커를 `/activities/`로 수정했습니다.
- Purdue 프로젝트의 개인 영어 발표 담당 문구를 영문 자료 검토로 수정했습니다.
- PRE-SKALA AI Agent와 어장지기 AI 양식장 관리 서비스는 이번 개정 범위에 포함하지 않았습니다.
- 공작기계 지표는 15개 외부 fold 평균과 RAW 단위 다수결 혼동행렬을 구분했습니다. Purdue 65.97%는 λ=5에서 Greedy와 Tabu의 모의 비용률 비교입니다.
- 빌드 도구가 없는 정적 사이트이며, `main` 브랜치의 루트를 GitHub Pages에 배포하는 구조를 유지합니다.
