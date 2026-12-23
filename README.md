# d3h1-Components

d3h1 블로그, 이력서, 시간표 마법사에서 함께 쓰기 위한 React 컴포넌트 패키지입니다. 컴포넌트는 shadcn/ui의 코드 규칙을 따릅니다.

## 요구 환경

| 항목 | 버전 |
| --- | --- |
| React | 19 |
| Tailwind CSS | 4 |

## 사용 방법

패키지를 설치합니다. 아직 npm에 배포하지 않았으므로, 이 저장소에서 `yarn pack`으로 만든 파일을 앱에서 설치합니다. 배포한 뒤에는 `yarn add @dohun0310/components`로 설치합니다.

```bash
# d3h1-Components 저장소에서
yarn pack -o d3h1-components.tgz

# 앱 저장소에서
yarn add @dohun0310/components@file:../d3h1-Components/d3h1-components.tgz
```

전역 CSS에서 Tailwind CSS 다음에 패키지 스타일을 불러옵니다. 패키지 스타일은 테마 변수를 정의하고, 컴포넌트 파일을 Tailwind CSS의 클래스 탐색 대상에 추가합니다.

```css
@import "tailwindcss";
@import "@dohun0310/components/styles.css";
```

컴포넌트는 파일 이름으로 불러옵니다.

```tsx
import { Button } from "@dohun0310/components/button";
```

## 개발 환경

| 항목 | 버전 |
| --- | --- |
| Node.js | 26 이상 |
| 패키지 매니저 | Corepack으로 활성화한 Yarn 4 |

Node.js 25부터 Corepack이 기본으로 포함되지 않으므로 먼저 설치한 뒤 활성화합니다.

```bash
npm install -g corepack
corepack enable
yarn install --immutable
```

## 컴포넌트 추가

`components.json`에 shadcn/ui CLI 설정이 있으므로, shadcn/ui 컴포넌트는 CLI로 `src/components/ui`에 추가합니다.

```bash
npx shadcn@latest add <컴포넌트 이름>
```

CLI가 만든 파일에는 이 저장소의 규칙을 직접 적용합니다. 입력 요소의 `shadow-xs`와 `dark:bg-input/30`을 지우고, 오버레이 배경은 `bg-background/80`으로 바꾸고, 화면에 보이는 문구와 화면 낭독기가 읽는 문구는 한국어로 바꿉니다. 다크 모드는 앱의 `dark` 변형을 따르므로, CLI가 `src/styles.css`에 `.dark` 클래스용 변수나 `@custom-variant dark`를 추가하면 지웁니다.

## 빌드

`dist`에 컴포넌트별 JavaScript 파일과 타입 선언, 스타일 파일을 만듭니다. `yarn pack`을 실행하거나 배포할 때도 먼저 빌드합니다.

```bash
yarn build
```

## 품질 검사

```bash
yarn typecheck
yarn lint
```
