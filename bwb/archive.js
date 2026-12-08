const search = document.querySelector("#file-search");
const category = document.querySelector("#file-category");
const count = document.querySelector("#file-count");
const cards = [...document.querySelectorAll(".file-card")].map(card => ({
  card,
  text: card.textContent.normalize("NFC").toLowerCase()
}));

function filterFiles() {
  const terms = search.value.normalize("NFC").trim().toLowerCase().split(/\s+/);
  let visible = 0;
  for (const { card, text } of cards) {
    card.hidden = (category.value !== "" && card.dataset.category !== category.value)
      || !terms.every(term => text.includes(term));
    if (!card.hidden) visible++;
  }
  count.textContent = visible ? visible + "개 파일" : "조건에 맞는 파일이 없습니다.";
}

search.addEventListener("input", filterFiles);
category.addEventListener("change", filterFiles);
