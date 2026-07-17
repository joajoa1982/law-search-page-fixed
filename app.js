const articles = [
  {
    article: "제1조",
    chapter: "제1장 총칙",
    title: "목적",
    body: "이 법은 행정정보의 통합관리와 공동활용에 관한 기본적인 사항을 정함으로써 행정의 효율성과 국민의 편익 증진에 이바지함을 목적으로 한다."
  },
  {
    article: "제2조",
    chapter: "제1장 총칙",
    title: "정의",
    body: `이 법에서 사용하는 용어의 뜻은 다음 각 호와 같다.
1. "행정정보"란 「전자정부법」 제2조제6호에 따른 행정정보를 말한다.
2. "공동활용"이란 행정기관 간 행정정보를 상호 제공하여 사용하는 것을 말한다.
3. "통합관리"란 「공공기록물 관리에 관한 법률」 제3조에 따른 기록물의 일부로 행정정보를 통합 관리하는 것을 말한다.
4. "데이터 표준"이란 행정정보의 공동활용을 위한 형식·코드·식별자에 관한 표준을 말한다.`
  },
  {
    article: "제3조",
    chapter: "제1장 총칙",
    title: "다른 법률과의 관계",
    body: "행정정보의 통합관리 및 공동활용에 관하여 다른 법률에 특별한 규정이 있는 경우를 제외하고는 이 법에서 정하는 바에 따른다. 특히 「개인정보 보호법」, 「공공데이터의 제공 및 이용 활성화에 관한 법률」, 「지능정보화 기본법」에 따른 사항은 해당 법률을 우선 적용한다."
  },
  {
    article: "제4조",
    searchContext: "제2장 기본계획 및 추진체계",
    chapter: "제2장 기본계획 및 추진체계",
    title: "국가 등의 책무",
    body: "국가와 지방자치단체는 행정정보의 통합관리와 공동활용을 위하여 필요한 시책을 수립하여야 한다. 행정안전부장관은 그 시책을 종합적으로 조정하며, 자세한 사항은 대통령령으로 정한다."
  },
  {
    article: "제5조",
    chapter: "제2장 기본계획 및 추진체계",
    title: "기본계획의 수립",
    body: `① 행정안전부장관은 행정정보 통합관리 기본계획을 5년마다 수립하여야 한다.
② 기본계획에는 다음 각 호의 사항을 포함하여야 한다.
1. 행정정보 통합관리의 기본방향
2. 행정정보 공동활용의 활성화 방안
3. 「전자정부법」 제3조의 행정기관 정보화 시책과의 연계
4. 그 밖에 대통령령으로 정하는 사항`
  },
  {
    article: "제6조",
    chapter: "제2장 기본계획 및 추진체계",
    title: "시행계획의 수립",
    body: "행정기관의 장은 매년 시행계획을 수립하여야 하며, 그 결과를 행정안전부장관에게 보고하여야 한다. 시행계획의 형식과 절차는 대통령령으로 정한다."
  },
  {
    article: "제7조",
    searchContext: "제3장 공동활용",
    chapter: "제3장 공동활용",
    title: "공동활용 협의회",
    body: "행정정보 공동활용에 관한 사항을 협의하기 위하여 행정안전부에 행정정보 공동활용 협의회를 둔다. 협의회의 구성과 운영에 필요한 사항은 대통령령으로 정한다."
  },
  {
    article: "제8조",
    chapter: "제3장 공동활용",
    title: "공동활용 신청",
    body: "행정기관의 장은 다른 행정기관이 보유한 행정정보를 활용하려는 경우에는 행정안전부장관에게 신청하여야 한다."
  },
  {
    article: "제9조",
    chapter: "제3장 공동활용",
    title: "공동활용 승인",
    body: "행정안전부장관은 신청을 받은 경우 「개인정보 보호법」 제17조에 따른 절차를 거쳐 30일 이내에 승인 여부를 결정하여야 한다."
  },
  {
    article: "제10조",
    searchContext: "제4장 데이터 표준화",
    chapter: "제3장 공동활용",
    title: "보안 조치",
    body: "공동활용 시 행정정보의 안전성 확보를 위하여 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 및 「개인정보 보호법」에서 정하는 보안 조치를 적용하여야 한다."
  },
  {
    article: "제11조",
    chapter: "제4장 데이터 표준화",
    title: "데이터 표준",
    body: "행정안전부장관은 데이터 표준을 정하여 고시할 수 있다. 데이터 표준의 적용 범위와 시기는 대통령령으로 정한다."
  },
  {
    article: "제12조",
    searchContext: "제5장 감독·벌칙",
    chapter: "제4장 데이터 표준화",
    title: "표준 적용 의무",
    body: "행정기관은 행정정보를 생산·관리·활용할 때 제11조에 따른 데이터 표준을 따라야 한다."
  },
  {
    article: "제13조",
    chapter: "제5장 감독·벌칙",
    title: "실태조사",
    body: "행정안전부장관은 매년 행정정보 통합관리 실태를 조사하여 그 결과를 공개한다."
  },
  {
    article: "제14조",
    searchContext: "부칙",
    chapter: "제5장 감독·벌칙",
    title: "과태료",
    body: `다음 각 호의 어느 하나에 해당하는 자에게는 1천만원 이하의 과태료를 부과한다.
1. 제8조를 위반하여 승인 없이 공동활용한 자
2. 제12조에 따른 데이터 표준을 정당한 사유 없이 위반한 자`
  },
  {
    article: "제15조",
    chapter: "부칙",
    title: "시행일",
    body: "이 법은 2026년 7월 1일부터 시행한다."
  }
];

const searchInput = document.querySelector("#searchInput");
const clearButton = document.querySelector("#clearButton");
const articleGrid = document.querySelector("#articles");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  })[character]);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlight(text, keyword) {
  const safeText = escapeHtml(text);
  if (!keyword) return safeText;

  const expression = new RegExp(`(${escapeRegExp(escapeHtml(keyword))})`, "gi");
  return safeText.replace(expression, "<mark>$1</mark>");
}

function renderArticles(keyword = "") {
  const normalizedKeyword = keyword.trim().toLocaleLowerCase("ko-KR");
  const filteredArticles = articles.filter(({ article, searchContext = "", title, body }) => {
    const searchableText = [article, searchContext, title, body]
      .join(" ")
      .toLocaleLowerCase("ko-KR");

    return searchableText.includes(normalizedKeyword);
  });

  articleGrid.innerHTML = filteredArticles.map(({ article, chapter, title, body }) => `
    <article class="article-card">
      <p class="chapter-name">${highlight(chapter, keyword.trim())}</p>
      <header class="card-heading">
        <span class="article-number">${highlight(article, keyword.trim())}</span>
        <h2>${highlight(title, keyword.trim())}</h2>
      </header>
      <p class="article-body">${highlight(body, keyword.trim())}</p>
    </article>
  `).join("");

  resultCount.textContent = `결과 ${filteredArticles.length}건`;
  emptyState.hidden = filteredArticles.length !== 0;
  articleGrid.hidden = filteredArticles.length === 0;
  clearButton.hidden = keyword.length === 0;
}

searchInput.addEventListener("input", (event) => {
  renderArticles(event.target.value);
});

clearButton.addEventListener("click", () => {
  searchInput.value = "";
  renderArticles();
  searchInput.focus();
});

renderArticles();
