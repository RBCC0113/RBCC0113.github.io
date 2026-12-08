const projects = [
  {
    slug: "ravenx", title: "RavenX", category: "AIRCRAFT DESIGN",
    image: "./assets/ravenx.jpg",
    summary: "항공기 형상과 발사·착륙 장치를 설계하고 비행 시뮬레이션으로 운용 조건을 검토한 프로젝트.",
    process: "OpenVSP로 기체 형상을 검토하고, PX4와 ArduPilot 시뮬레이션 기록에서 접근 경로와 착륙 조건을 비교했습니다."
  },
  {
    slug: "hopping-drone", title: "Hoped", category: "FLIGHT SIMULATION",
    image: "./assets/hoped.jpg",
    summary: "도약하는 드론의 비행과 제어를 시뮬레이션으로 탐구하는 프로젝트."
  },
  {
    slug: "project-hub", title: "Project Hub", category: "WEB DEVELOPMENT",
    summary: "팀 프로젝트의 진행 상황, 문제 해결 기록, 데모를 한곳에 모은 웹사이트."
  },
  {
    slug: "highrey", title: "Highrey", category: "WEB DEVELOPMENT",
    image: "./assets/highrey.jpg",
    summary: "단어 사이의 연결을 그래프로 탐색하는 웹 도구."
  }
];

const grid = document.querySelector("#project-grid");
const dialog = document.querySelector("#project-dialog");
const detailImage = document.querySelector("#project-image");
const detailList = document.querySelector("#project-details");
const pdf = document.querySelector("#project-pdf");
const fields = { role: "내 역할", process: "설계·구현 과정", result: "검증 결과" };

function openProject(project) {
  document.querySelector("#project-category").textContent = project.category;
  document.querySelector("#project-title").textContent = project.title;
  document.querySelector("#project-summary").textContent = project.summary;
  detailImage.hidden = !project.image;
  if (project.image) detailImage.src = project.image;
  else detailImage.removeAttribute("src");
  document.querySelector("#project-actions").hidden = !project.pdf;
  if (project.pdf) pdf.href = project.pdf;
  else pdf.removeAttribute("href");

  detailList.replaceChildren();
  for (const [field, label] of Object.entries(fields)) {
    if (!project[field]) continue;
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = label;
    definition.textContent = project[field];
    detailList.append(term, definition);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
}

for (const project of projects) {
  const card = document.createElement("button");
  card.type = "button";
  card.id = project.slug;
  card.className = "card";
  card.setAttribute("aria-haspopup", "dialog");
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
    media.textContent = "PROJECT HUB";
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
  card.addEventListener("click", () => openProject(project));
  grid.append(card);
}
