# 프로젝트 작업 규칙

코드를 수정하기 전에 이 문서와 관련 기존 파일 및 설정을 확인하고 필요한 부분만 수정합니다.

- Vanilla JavaScript를 사용하고 HTML, CSS, JavaScript는 각각 별도 파일로 작성합니다.
- `index.html`과 `vite.config.js` 등 설정 파일은 프로젝트 루트에 두고, 애플리케이션의 CSS와 JavaScript는 `src`에 둡니다.
- HTML에서 JavaScript 진입 파일을 `type="module"`로 연결하고, 진입 파일에서 CSS를 `import`하여 Vite 빌드에 포함합니다.
- 외부 JavaScript 라이브러리는 `npm install`로 설치하고 모듈로 `import`합니다. CDN을 사용하지 않습니다.
- Vite의 기본 진입점인 루트 `index.html`과 기본 출력 디렉터리인 `dist`를 사용합니다. 코드 변경 후 `npm run build`로 빌드를 확인합니다.

## Netlify 배포

GitHub 저장소를 Netlify에 연결하고 다음 빌드 설정을 사용합니다.

| 항목 | 값 |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |
