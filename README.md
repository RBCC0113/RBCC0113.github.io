# Engineering Portfolio

`index.html`을 브라우저로 열면 미리 볼 수 있습니다. 빌드나 패키지 설치가 필요 없습니다.

프로젝트는 `portfolio.js`의 `projects`에 있습니다. 정리된 본문을 `role`, `process`, `result`에 입력하면 공유 가능한 상세 페이지에 표시됩니다. 사진과 PDF는 `assets/`에 넣고 각각 `image`와 `pdf`에 상대 경로를 적습니다. 영상은 `videos`에 YouTube 영상 ID와 제목을 추가합니다. Shorts에는 `short: true`를 붙입니다.

GitHub Pages에 배포할 때는 이 디렉터리의 파일을 `RBCC0113.github.io` 저장소의 루트에 올립니다. Settings → Pages에서 Deploy from a branch를 선택하고 `main`과 `/ (root)`를 저장합니다.

소개, 프로젝트 상세, 이미지와 PDF는 이 저장소에서 제공됩니다. 외부 서버를 연결하기 전에도 사이트가 동작하며, `main`에 push할 때마다 GitHub Pages가 새 버전을 배포합니다.

## BWB 3m MotherGoose

`bwb/index.html`은 경상대 웹보고서의 전체 본문과 대화형 공력 해석 그래프를 제공합니다. `bwb/archive.html`에서 도면과 CAD 원본을 필요한 형식으로 찾아 내려받을 수 있습니다. `bwb/files/`의 파일은 Git에서 원본 바이트를 보존합니다.

## 프로젝트 기술 페이지

`projects/<slug>/index.html`은 각 프로젝트의 개요, 기술별 본문, 해석 자료와 공개 개발 기록을 담는 정적 페이지입니다. 공통 스타일은 `projects/report.css`, 가져온 그림은 `projects/media/`에 있습니다. 홈 카드와 기존 상세 주소는 `portfolio.js`에 정의된 기술 페이지로 연결됩니다.
