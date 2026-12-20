
/* 페이지: 플러스원(pages/내아이디/index.html)   만든 사람: 이름(GitHub 아이디)
   맡은 기능: 플러스원 페이지(쓰는 API: API 이름, 키 이름)
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 없음 / 있으면 내 사이트 README.md의 생성형 AI 사용 내역에 */

// app.js : 키가 필요한 API를 불러와 결과 칸에 넣기(4단계). 주석을 따라 여러분이 채웁니다


async function loadPlusOne() {
  const result = document.getElementById("result");
  const input = document.getElementById("q");

  const key = getKey("DATA_GO_KR_KEY");

  if (key === "") {
    setState(result, "error", "API 키가 없습니다.");
    return;
  }

  const foodName = input.value.trim();

  if (foodName === "") {
    setState(result, "error", "검색할 음식 이름을 입력해주세요.");
    input.focus();
    return;
  }

  setState(result, "loading", "맛있는 레시피를 찾고 있습니다!");

  const url =
    "https://openapi.foodsafetykorea.go.kr/api/" +
    key +
    "/COOKRCP01/JSON/1/100/RCP_NM=" +
    encodeURIComponent(foodName);

  try {
    const data = await fetchJSON(url);

    const apiData = data.COOKRCP01;

    if (!apiData || !apiData.row) {
      setState(result, "empty", "검색 결과가 없습니다. 다른 음식 이름을 검색해보세요.");
      return;
    }

    const items = apiData.row;

    if (items.length === 0) {
      setState(result, "empty", "검색 결과가 없습니다. 다른 음식 이름을 검색해보세요.");
      return;
    }

    setState(result, "done", "");

    result.innerHTML = `
      <h2>'${escapeHTML(foodName)}' 검색 결과</h2>
      <p class="count">총 ${items.length}개의 레시피를 찾았습니다.</p>

      <div class="recipe-list">
        ${items.map(item => `
          <article class="recipe-card">

            <h2>${escapeHTML(item.RCP_NM || "이름 없는 레시피")}</h2>

            ${item.ATT_FILE_NO_MK ? `
              <img
                src="${escapeHTML(item.ATT_FILE_NO_MK)}"
                alt="${escapeHTML(item.RCP_NM || "음식 사진")}"
                class="recipe-image"
              >
            ` : ""}

            <div class="recipe-info">
              <p><strong>종류</strong> : ${escapeHTML(item.RCP_PAT2 || "정보 없음")}</p>
              <p><strong>조리 방법</strong> : ${escapeHTML(item.RCP_WAY2 || "정보 없음")}</p>
              <p><strong>칼로리</strong> : ${escapeHTML(item.INFO_ENG || "정보 없음")} kcal</p>
            </div>

            <h3>재료</h3>
            <p class="ingredients">
              ${escapeHTML(item.RCP_PARTS_DTLS || "재료 정보가 없습니다.")}
            </p>

            <h3>조리 방법</h3>

            <div class="steps">
              ${Array.from({ length: 20 }, (_, i) => {
                const number = String(i + 1).padStart(2, "0");
                const manual = item["MANUAL" + number];

                if (!manual) return "";

                return `
                  <div class="step">
                    <p><strong>${i + 1}단계</strong></p>
                    <p>${escapeHTML(manual)}</p>
                  </div>
                `;
              }).join("")}
            </div>

          </article>
        `).join("")}
      </div>
    `;

  } catch (err) {
    setState(result, "error", "레시피를 불러오지 못했습니다. " + err.message);
  }
}

document.getElementById("searchBtn").addEventListener("click", loadPlusOne);

document.getElementById("q").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    loadPlusOne();
  }
});
