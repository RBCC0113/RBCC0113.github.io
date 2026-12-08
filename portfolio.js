const projects = [
  {
    slug: "bwb", title: "BWB 3m MotherGoose", category: "항공기 설계",
    report: "./bwb/",
    image: "./bwb/img/finals-airframe.jpg",
    summary: "2025년 전국 대학생 자작모형항공기 경진대회에 출전한 DuctDuct 팀의 3m급 혼합익기. BWB 동체와 결합익을 적용하고, 90mm 전동 덕티드 팬 두 개를 탑재했습니다.",
    process: "고종횡비 주익의 처짐을 줄이기 위해 후방 결합익을 적용했습니다. 주익의 카본 파이프 스파와 3D 프린팅 결합부를 사용해 기체를 제작했고, 대회 이후 OpenVSP/VSPAERO와 XFLR5로 공력 특성을 추가 검토했습니다.",
    result: "2025년 8월 30일 경남 고성에서 본선 비행심사를 진행했고, 고정익 창작 부문 장려상을 받았습니다.",
    videos: [
      { id: "1LJJETUUHeY", title: "MotherGoose 본선 이륙" },
      { id: "eXj3QoclZss", title: "고정익 창작기 비행" },
      { id: "yD7ELpwwUcQ", title: "경상대 대회 비행 Shorts", short: true },
      { id: "q0ahm-OTdSg", title: "2025년 10월 6일 Shorts", short: true }
    ],
    gallery: [
      { image: "./assets/mother-goose-openvsp.png", caption: "OpenVSP 모델의 주익, 결합익과 수직미익" },
      { image: "./assets/mother-goose-structure.jpg", caption: "주익 구조 도면과 카본 파이프 배치" },
      { image: "./assets/mother-goose-polar.png", caption: "VSPAERO로 해석한 양항비 곡선" }
    ]
  },
  {
    slug: "ravenx", title: "RavenX", category: "항공기 설계",
    report: "./projects/ravenx/",
    image: "./assets/ravenx.jpg",
    summary: "항공기 형상과 발사·착륙 장치를 설계하고 비행 시뮬레이션으로 운용 조건을 검토한 프로젝트.",
    process: "OpenVSP로 기체 형상을 검토하고, PX4와 ArduPilot 시뮬레이션 기록에서 접근 경로와 착륙 조건을 비교했습니다."
  },
  {
    slug: "hanova-mint", title: "Hanova MINT", category: "비행 제어·시뮬레이션",
    report: "./projects/hanova-mint/",
    image: "./projects/media/mint-t7-flight.png",
    summary: "지형과 공력 모델을 표준화해 PX4·ArduPilot의 비행을 같은 시나리오에서 비교하는 시뮬레이션 도구."
  },
  {
    slug: "computational-aircraft-design", title: "비행체전산설계", category: "항공기 설계",
    report: "./projects/computational-aircraft-design/",
    image: "./projects/media/course-halo-model.png",
    summary: "비전설 과제 모음. XFOIL 익형 해석, AVL·XFLR5 비교, BWB, HAPS, VSPAERO, CATIA 구조해석과 HALO 틸트로터 설계."
  },
  {
    slug: "hopping-drone", title: "Hoped", category: "비행 제어·시뮬레이션",
    report: "./projects/hopping-drone/",
    image: "./assets/hoped.jpg",
    summary: "도약하는 드론의 비행과 제어를 시뮬레이션으로 탐구하는 프로젝트."
  },
  {
    slug: "mother-goose", title: "MotherGoose · AI Top Gun", category: "비행 제어·시뮬레이션",
    report: "./projects/mother-goose/",
    image: "./assets/mother-goose-ai.jpg",
    summary: "비행 시뮬레이터에서 강화학습 기반 AI 조종과 편대 비행을 탐구한 프로젝트."
  },
  {
    slug: "rotating-deto", title: "Rotating Detonation Engine", category: "추진 연구",
    report: "./projects/rotating-deto/",
    image: "./assets/rotating-deto.jpg",
    summary: "회전폭굉 엔진의 작동 원리와 관련 문헌을 조사하고 설계 검토 도구를 정리한 프로젝트."
  },
  {
    slug: "venom", title: "Venom", category: "기구 설계",
    report: "./projects/venom/",
    summary: "사용자의 움직임을 보조하는 착용형 시스템과 인간·AI 인터페이스를 탐색한 개념 설계."
  },
  {
    slug: "project-hub", title: "Project Hub", category: "웹 도구",
    report: "./projects/project-hub/",
    summary: "팀 프로젝트의 진행 상황, 문제 해결 기록, 데모를 한곳에 모은 웹사이트."
  },
  {
    slug: "highrey", title: "Highrey", category: "웹 도구",
    report: "./projects/highrey/",
    image: "./assets/highrey.jpg",
    summary: "단어 사이의 연결을 그래프로 탐색하는 웹 도구."
  }
];

const fields = { role: "내 역할", process: "설계·구현 과정", result: "검증 결과" };

function renderProject(project) {
  if (project.report) {
    location.replace(project.report);
    return;
  }
  const detailImage = document.querySelector("#project-image");
  const detailList = document.querySelector("#project-details");
  const pdf = document.querySelector("#project-pdf");
  document.title = project.title + " · RBCC0113";
  document.querySelector("#project-category").textContent = project.category;
  document.querySelector("#project-title").textContent = project.title;
  document.querySelector("#project-summary").textContent = project.summary;
  if (project.image) {
    detailImage.hidden = false;
    detailImage.src = project.image;
    detailImage.alt = project.title + " 대표 이미지";
  }
  document.querySelector("#project-actions").hidden = !project.pdf;
  if (project.pdf) pdf.href = project.pdf;

  for (const [field, label] of Object.entries(fields)) {
    if (!project[field]) continue;
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = label;
    definition.textContent = project[field];
    detailList.append(term, definition);
  }
  if (project.gallery?.length) {
    const section = document.querySelector("#project-gallery");
    const gallery = section.querySelector(".project-gallery-grid");
    for (const item of project.gallery) {
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      const caption = document.createElement("figcaption");
      image.src = item.image;
      image.alt = item.caption;
      image.loading = "lazy";
      caption.textContent = item.caption;
      figure.append(image, caption);
      gallery.append(figure);
    }
    section.hidden = false;
  }
  if (project.videos?.length) renderVideos(project.videos);
}

function renderVideos(videos) {
  const section = document.querySelector("#project-video");
  const list = document.querySelector("#video-list");
  const screen = document.querySelector("#video-screen");
  for (const video of videos) {
    const row = document.createElement("li");
    const play = document.createElement("button");
    const link = document.createElement("a");
    play.type = "button";
    play.className = "button";
    play.textContent = video.title + " 재생";
    link.href = video.short ? "https://www.youtube.com/shorts/" + video.id : "https://www.youtube.com/watch?v=" + video.id;
    link.textContent = "YouTube에서 보기";
    play.addEventListener("click", () => {
      const player = document.createElement("iframe");
      player.src = "https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1";
      player.title = video.title;
      player.allow = "autoplay; encrypted-media; picture-in-picture";
      player.allowFullscreen = true;
      player.classList.toggle("short-video", Boolean(video.short));
      screen.replaceChildren(player);
      player.focus();
    });
    row.append(play, link);
    list.append(row);
  }
  section.hidden = false;
}

function createCard(project) {
  const card = document.createElement("a");
  card.href = project.report ?? ("./project.html?" + new URLSearchParams({ id: project.slug }));
  card.id = project.slug;
  card.className = "card";
  if (project.report) card.classList.add("report-card");
  const media = document.createElement("span");
  media.className = "card-media";
  if (project.image) {
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = "";
    image.loading = "lazy";
    media.append(image);
  } else {
    media.classList.add("hub-media");
    media.textContent = project.title;
    media.setAttribute("aria-hidden", "true");
  }

  const copy = document.createElement("span");
  copy.className = "card-copy";
  const category = document.createElement("span");
  category.className = "label";
  category.textContent = project.category;
  const title = document.createElement("strong");
  title.textContent = project.title;
  const description = document.createElement("span");
  description.className = "description";
  description.textContent = project.summary;
  copy.append(category, title, description);
  card.append(media, copy);
  return card;
}

const grid = document.querySelector("#project-grid");
if (grid) {
  const search = document.querySelector("#project-search");
  const field = document.querySelector("#project-field");
  const count = document.querySelector("#project-count");
  const cards = projects.map(project => ({
    project,
    card: createCard(project),
    searchable: [project.title, project.category, project.summary, project.process].join(" ").normalize("NFC").toLowerCase()
  }));

  for (const category of new Set(projects.map(project => project.category))) {
    field.add(new Option(category, category));
  }
  grid.append(...cards.map(item => item.card));

  function filterProjects() {
    const terms = search.value.normalize("NFC").trim().toLowerCase().split(/\s+/);
    let visible = 0;
    for (const { project, card, searchable } of cards) {
      card.hidden = (field.value !== "" && project.category !== field.value)
        || !terms.every(term => searchable.includes(term));
      if (!card.hidden) visible++;
    }
    count.textContent = visible ? visible + "개 프로젝트" : "검색 결과가 없습니다.";
  }
  document.querySelector("#project-controls").addEventListener("submit", event => event.preventDefault());
  search.addEventListener("input", filterProjects);
  field.addEventListener("change", filterProjects);
  filterProjects();
} else {
  const slug = new URLSearchParams(location.search).get("id");
  const project = projects.find(item => item.slug === slug);
  if (project) renderProject(project);
}
