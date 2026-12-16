# dfluid-assignment

## 실행

```bash
npm install
npm run dev
```

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` | ESLint 검사 |
| `npm run lint:style` | Stylelint 검사 (SCSS) |

## 기술 스택

- Next.js 16 (App Router), React 19, TypeScript
- SCSS + Stylelint

## 폴더 구조

```
src/
  app/                  라우팅 전용 (page, layout, loading, error)
    _components/        해당 페이지에서만 쓰는 컴포넌트
  features/             기능(도메인) 단위 묶음
    [기능명]/
      components/
      hooks/
      api.ts
      types.ts
  components/
    ui/                 공용 UI (Button, Modal 등)
    layout/             공용 레이아웃 (Header, Footer 등)
  hooks/                여러 기능에서 함께 쓰는 훅
  lib/                  fetch 래퍼, 유틸, 상수
  styles/               공용 SCSS (변수, 믹스인)
  types/                전역 공용 타입
```

### 구조를 이렇게 잡은 이유

- `app/`은 라우팅만 맡고, 그 외 코드는 `app/` 밖에 둬서 라우트와 로직을 분리했습니다.
- 한 페이지에서만 쓰는 코드는 페이지 옆 `_components/`에 둡니다. `_` 폴더는 Next.js 라우팅에서 제외됩니다.
- 기능 단위 코드는 `features/`에 모아 관련 파일을 한곳에서 찾을 수 있게 했습니다.
- 두 곳 이상에서 쓰이게 되면 `components/`, `hooks/`, `lib/`로 올립니다.

### 규칙

- import 경로는 `@/*` 별칭 하나로 통일합니다.
- `'use client'`는 상호작용이 필요한 컴포넌트에만 붙이고, 페이지는 서버 컴포넌트로 둡니다.
- 폴더는 kebab-case, 컴포넌트 파일은 PascalCase로 작성합니다.
