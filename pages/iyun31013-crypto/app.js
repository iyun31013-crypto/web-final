
// ========================================
// FILMLOG 영화 수상작 검색
// ========================================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieResult = document.getElementById("movieResult");
const awardResult = document.getElementById("awardResult");
const resultCount = document.getElementById("resultCount");

let currentMovies = [];

// 영화별 수상 정보
// 시상식, 수상 연도, 수상 부문을 각각 구분합니다.
const awardData = {
    496243: {
        awards: [
            {
                ceremony: "아카데미 시상식",
                year: "2020년",
                categories: [
                    "작품상",
                    "감독상",
                    "각본상",
                    "국제장편영화상"
                ]
            },
            {
                ceremony: "칸 영화제",
                year: "2019년",
                categories: ["황금종려상"]
            }
        ]
    },

    313369: {
        awards: [
            {
                ceremony: "아카데미 시상식",
                year: "2017년",
                categories: [
                    "감독상",
                    "여우주연상",
                    "촬영상",
                    "미술상",
                    "작곡상",
                    "주제가상"
                ]
            },
            {
                ceremony: "골든글로브",
                year: "2017년",
                categories: [
                    "뮤지컬·코미디 작품상",
                    "감독상",
                    "남우주연상",
                    "여우주연상",
                    "각본상",
                    "음악상"
                ]
            }
        ]
    },

    872585: {
        awards: [
            {
                ceremony: "아카데미 시상식",
                year: "2024년",
                categories: [
                    "작품상",
                    "감독상",
                    "남우주연상",
                    "남우조연상",
                    "촬영상",
                    "편집상",
                    "음악상"
                ]
            }
        ]
    },

    597: {
        awards: [
            {
                ceremony: "아카데미 시상식",
                year: "1998년",
                categories: [
                    "작품상",
                    "감독상",
                    "촬영상",
                    "편집상",
                    "음악상",
                    "주제가상",
                    "미술상",
                    "의상상",
                    "음향상",
                    "음향효과상",
                    "시각효과상"
                ]
            }
        ]
    },

    545611: {
        awards: [
            {
                ceremony: "아카데미 시상식",
                year: "2023년",
                categories: [
                    "작품상",
                    "감독상",
                    "여우주연상",
                    "남우조연상",
                    "여우조연상",
                    "각본상",
                    "편집상"
                ]
            }
        ]
    }
};

// 검색 안내 메시지
function showMessage(message, type = "info") {
    movieResult.innerHTML = `
        <div class="message ${type}" role="status">
            ${escapeHTML(message)}
        </div>
    `;
}

// 영화 검색
async function searchMovie() {
    const keyword = searchInput.value.trim();

    // 검색어 미입력 확인
    if (!keyword) {
        resultCount.textContent = "";
        awardResult.innerHTML = "";
        showMessage("검색할 영화 제목을 입력해 주세요.");
        searchInput.focus();
        return;
    }

    // 이전 결과 초기화
    searchBtn.disabled = true;
    searchBtn.textContent = "검색 중";

    resultCount.textContent = "";
    awardResult.innerHTML = "";
    movieResult.innerHTML = `
        <div class="message" role="status">
            영화를 검색하고 있습니다. 잠시만 기다려 주세요.
        </div>
    `;

    let timeoutId;

    try {
        // API 키 확인
        if (!getKey("TMDB_KEY")) {
            throw new Error(
                "TMDB API 키가 확인되지 않습니다. keys.js를 확인해 주세요."
            );
        }

        const url = tmdbUrl("search/movie", {
            query: keyword,
            page: 1,
            include_adult: false
        });

        // 응답이 너무 오래 걸리는 경우 안내
        const timeoutPromise = new Promise(function(resolve, reject) {
            timeoutId = setTimeout(function() {
                reject(new Error(
                    "검색 시간이 초과되었습니다. 잠시 후 다시 시도해 주세요."
                ));
            }, 15000);
        });

        const data = await Promise.race([
            fetchJSON(url),
            timeoutPromise
        ]);

        clearTimeout(timeoutId);

        // 검색 결과 없음
        if (!data.results || data.results.length === 0) {
            currentMovies = [];
            resultCount.textContent = "검색 결과 0편";

            showMessage(
                `"${keyword}"에 해당하는 영화를 찾지 못했습니다. 영화 제목을 다시 확인해 주세요.`,
                "empty"
            );
            return;
        }

        // 최대 10개 표시
        currentMovies = data.results.slice(0, 10);

        resultCount.textContent =
            `검색 결과 ${currentMovies.length}편`;

        showMovies(currentMovies);

    } catch (error) {
        currentMovies = [];
        resultCount.textContent = "";
        awardResult.innerHTML = "";

        showMessage(
            error.message || "검색 중 오류가 발생했습니다. 다시 시도해 주세요.",
            "error"
        );

    } finally {
        clearTimeout(timeoutId);
        searchBtn.disabled = false;
        searchBtn.textContent = "검색";
    }
}

// 검색 결과 영화 카드 표시
function showMovies(movies) {
    movieResult.innerHTML = movies.map(function(movie) {
        const title = escapeHTML(movie.title || "제목 정보 없음");
        const date = escapeHTML(movie.release_date || "정보 없음");
        const rating = Number(movie.vote_average || 0).toFixed(1);

        const poster = movie.poster_path
            ? `
                <img
                    class="movie-poster"
                    src="${posterUrl(movie.poster_path, "w342")}"
                    alt="${title} 포스터"
                >
            `
            : `
                <div class="poster-fallback">
                    포스터 없음
                </div>
            `;

        return `
            <article class="movie-card">
                ${poster}

                <div class="movie-info">
                    <h2>${title}</h2>

                    <p>개봉일: ${date}</p>

                    <span class="movie-rating">
                        평점 ${rating}
                    </span>

                    <button
                        type="button"
                        class="award-view-btn"
                        data-movie-id="${Number(movie.id)}"
                    >
                        수상 정보 보기
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

// 선택한 영화의 수상 정보 표시
function showAwards(movieId) {
    const movie = currentMovies.find(function(item) {
        return Number(item.id) === Number(movieId);
    });

    if (!movie) {
        return;
    }

    const movieAwards = awardData[movieId];

    let html = `
        <h2 class="award-title">
            ${escapeHTML(movie.title)} 수상 내역
        </h2>
    `;

    // 등록된 수상 정보가 없는 경우
    if (!movieAwards || !movieAwards.awards.length) {
        html += `
            <div class="message empty" role="status">
                현재 등록된 수상 정보가 없습니다.
                다른 영화를 검색해 보세요.
            </div>
        `;

        awardResult.innerHTML = html;
        awardResult.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        return;
    }

    // 시상식별 수상 정보 표시
    movieAwards.awards.forEach(function(award) {
        html += `
            <article class="award-card">

                <div class="award-header">
                    <h3>
                        ${escapeHTML(award.ceremony)}
                    </h3>

                    <span class="award-year">
                        ${escapeHTML(award.year)}
                    </span>
                </div>

                <div class="award-detail">
                    <strong>수상 부문</strong>

                    <ul>
                        ${award.categories.map(function(category) {
                            return `
                                <li>${escapeHTML(category)}</li>
                            `;
                        }).join("")}
                    </ul>
                </div>

            </article>
        `;
    });

    awardResult.innerHTML = html;

    awardResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// 수상 정보 버튼 클릭
movieResult.addEventListener("click", function(event) {
    const button = event.target.closest(".award-view-btn");

    if (!button) {
        return;
    }

    showAwards(button.dataset.movieId);
});

// 검색 버튼 클릭
searchBtn.addEventListener("click", searchMovie);

// Enter 키 검색
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchMovie();
    }
});
