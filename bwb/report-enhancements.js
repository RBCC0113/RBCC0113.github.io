const viewer = document.createElement("dialog");
viewer.className = "image-viewer";
viewer.setAttribute("aria-label", "도면과 사진 확대");
viewer.innerHTML = '<header><form method="dialog"><button class="image-close" type="submit">닫기</button></form><a target="_blank" rel="noopener">원본 이미지 열기</a></header><img alt="">';
document.body.append(viewer);

for (const image of document.querySelectorAll("main figure img, main .report-prose img")) {
  const zoom = document.createElement("button");
  zoom.type = "button";
  zoom.className = "figure-zoom";
  zoom.setAttribute("aria-label", image.alt ? image.alt + " 확대" : "이미지 확대");
  image.replaceWith(zoom);
  zoom.append(image);
  zoom.addEventListener("click", () => {
    const full = viewer.querySelector("img");
    full.src = image.currentSrc || image.src;
    full.alt = image.alt;
    viewer.querySelector("a").href = full.src;
    viewer.showModal();
  });
}

const screen = document.querySelector("#video-screen");
for (const button of document.querySelectorAll("[data-video]")) {
  button.addEventListener("click", () => {
    const player = document.createElement("iframe");
    player.title = button.textContent;
    player.src = "https://www.youtube-nocookie.com/embed/" + button.dataset.video + "?autoplay=1";
    player.allow = "autoplay; encrypted-media; picture-in-picture";
    player.allowFullscreen = true;
    player.classList.toggle("short-video", button.dataset.short === "true");
    screen.replaceChildren(player);
    player.focus();
  });
}
