# d3h1-Components

d3h1 블로그, 이력서, 시간표 마법사에서 함께 쓰기 위한 React 컴포넌트 패키지입니다. 컴포넌트는 shadcn/ui의 코드 규칙을 따릅니다.

## 요구 환경

| 항목 | 버전 |
| --- | --- |
| React | 19 |
| Tailwind CSS | 4 |

## 사용 방법

패키지를 설치합니다.

```bash
yarn add @d3h1/components
```

전역 CSS에서 Tailwind CSS 다음에 패키지 스타일을 불러옵니다. 패키지 스타일은 테마 변수를 정의하고, 컴포넌트 파일을 Tailwind CSS의 클래스 탐색 대상에 추가합니다.

```css
@import "tailwindcss";
@import "@d3h1/components/styles.css";
```

컴포넌트는 파일 이름으로 불러옵니다.

```tsx
import { Button } from "@d3h1/components/button";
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
