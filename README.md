# cardeal-web-mobile

카딜 앱에서 WebView로 띄울 모바일 전용 웹 프로젝트입니다.  
`cardeal-web`과 같은 SvelteKit 기반으로 맞추고, 실제 모바일 화면은 이 프로젝트에서 새로 개발합니다.

## Stack

- SvelteKit
- Svelte 5 runes
- TypeScript
- Vite
- Tailwind CSS 4
- Node adapter

## Setup

```bash
npm install
cp .env.example .env
```

`.env` 기본값:

```bash
PUBLIC_CARDEAL_API_BASE_URL=http://52.78.11.231
PUBLIC_CARDEAL_WEB_URL=http://52.78.11.231
```

## Commands

```bash
npm run dev
npm run dev:host
npm run check
npm run build
npm run preview
```

Flutter 앱은 기본적으로 배포/개발 서버 URL을 WebView로 띄웁니다.

```bash
flutter run
```

로컬 모바일 웹을 Flutter 앱에서 볼 때만 URL을 덮어씁니다.

```bash
npm run dev
flutter run --dart-define=CARDEAL_WEB_URL=http://10.0.2.2:5173
```

iOS 시뮬레이터에서 로컬 웹을 볼 때는 아래처럼 실행합니다.

```bash
flutter run --dart-define=CARDEAL_WEB_URL=http://localhost:5173
```

`npm run dev`는 5173 포트를 고정으로 사용합니다. 5173이 이미 사용 중이면 다른 포트로 넘어가지 않고 실패하므로, 기존 5173 프로세스를 종료한 뒤 다시 실행합니다.

운영/테스트 서버로 앱을 붙일 때는 Flutter 실행 또는 빌드 시 `CARDEAL_WEB_URL`에 배포 URL을 넣습니다.
