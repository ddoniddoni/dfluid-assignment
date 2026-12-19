# dfluid-assignment

## 실행

```bash
npm install
npm run dev
```

뉴스레터 배경 사진은 [Unsplash API](https://unsplash.com/developers)에서 받습니다. 프로젝트 루트에 `.env.local`을 만들고 Access Key를 넣어 주세요. 키가 없으면 사진 대신 어두운 배경이 나옵니다.

```
UNSPLASH_ACCESS_KEY=발급받은_키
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
  features/             기능(섹션) 단위 묶음: profiles, newsletter, landmarks
    [기능명]/
      index.ts          공개 API (기능 밖에서는 여기로만 import)
      components/
        Foo.tsx
        Foo.module.scss 컴포넌트 전용 스타일 (CSS Modules)
      types.ts          도메인 타입
      data.ts           정적 데이터
      constants.ts
      utils.ts          순수 함수 (필터, 검증 등)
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
- 컴포넌트·훅·API 등 기능 단위 코드는 `features/`에 모아 관련 파일을 한곳에서 찾을 수 있게 했습니다.
- 두 곳 이상에서 쓰이게 되면 `components/`, `hooks/`, `lib/`로 올립니다.

### 규칙

- import 경로는 `@/*` 별칭 하나로 통일합니다.
- 기능 밖에서는 `@/features/[기능명]`(index.ts)으로만 import하고, 기능 안에서는 파일을 직접 import합니다. index.ts는 기능당 하나만 두고 `export *` 없이 필요한 것만 내보냅니다.
- `'use client'`는 상호작용이 필요한 컴포넌트에만 붙이고, 페이지는 서버 컴포넌트로 둡니다.
- 폴더는 kebab-case, 컴포넌트 파일은 PascalCase로 작성합니다.

### 스타일 규칙

- 컴포넌트 스타일은 컴포넌트 옆 `Foo.module.scss`에 두고 `className={styles.title}`로 씁니다. 클래스 이름이 파일 단위로 격리되므로 `.title`, `.image`처럼 짧게 짓습니다.
- `app/globals.scss`에는 진짜 전역만 둡니다: 디자인 토큰(`:root`), reset, `.container`, `.section-title`, `.visually-hidden`.
- 선택·오류 같은 상태는 클래스 대신 `aria-pressed`, `aria-invalid`, `data-status` 같은 속성 선택자로 스타일링합니다.
- 클래스 이름은 kebab-case, 속성은 논리 속성(`inline-size`, `margin-inline` 등)만 씁니다. Stylelint가 검사합니다.
