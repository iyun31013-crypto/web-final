
// 영화 수상작 검색 기능

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieResult = document.getElementById("movieResult");
const awardResult = document.getElementById("awardResult");

// TMDB API 주소
const TMDB_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

// 영화별 수상 정보
// TMDB 영화 ID를 기준으로 연결합니다.
const awardData = {
    496243: {
        awards: [
            {
                name: "아카데미 시상식",
                year: "2020년",
                result: "작품상, 감독상, 각본상, 국제장편영화상 수상"
            },
            {
                name: "칸 영화제",
                year: "2019년",
                result: "황금종려상 수상"
            }
        ]
    },

    313369: {
        awards: [
            {
                name: "아카데미 시상식",
                year: "2017년",
                result: "감독상, 여우주연상 등 6개 부문 수상"
            },
            {
                name: "골든글로브",
                year: "2017년",
                result: "뮤지컬·코미디 작품상 등 7개 부문 수상"
            }
        ]
    },

    872585: {
        awards: [
            {
                name: "아카데미 시상식",
                year: "2024년",
                result: "작품상, 감독상, 남우주연상 등 7개 부문 수상"
            }
        ]
    },

    597: {
        awards: [
            {
                name: "아카데미 시상식",
                year: "1998년",
                result: "작품상, 감독상 등 11개 부문 수상"
            }
        ]
    },

    545611: {
        awards: [
            {
                name: "아카데미 시상식",
                year: "2023년",
                result: "작품상, 감독상, 여우주연상 등 7개 부문 수상"
            }
        ]
    }
};

// HTML 특수문자 처리
function escapeHTML(text) {
    return String(text || "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// 영화 검색
async function searchMovie() {
    const keyword = searchInput.value.trim();

    if (!keyword) {
        alert("영화 제목을 입력해 주세요.");
        return;
    }

    movieResult.innerHTML =
        '<p class="message">영화를 검색하고 있습니다...</p>';

    awardResult.innerHTML = "";

    try {
        if (typeof TMDB_KEY === "undefined" || !TMDB_KEY) {
            throw new Error("TMDB API 키를 확인해 주세요.");
        }

        const response = await fetch(
            `${TMDB_URL}/search/movie?api_key=${TMDB_KEY}&query=${encodeURIComponent(keyword)}&language=ko-KR`
        );

        if (!response.ok) {
            throw new Error("영화 검색 요청에 실패했습니다.");
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            movieResult.innerHTML =
                '<p class="message">검색 결과가 없습니다.</p>';
            return;
        }

        // 첫 번째 검색 결과 표시
        const movie = data.results[0];

        showMovie(movie);
        showAwards(movie.id);

    } catch (error) {
        movieResult.innerHTML =
            `<p class="message">${escapeHTML(error.message)}</p>`;
    }
}

// 영화 정보 출력
function showMovie(movie) {
    const poster = movie.poster_path
        ? IMAGE_URL + movie.poster_path
        : "";

    movieResult.innerHTML = `
        <div class="movie-card">
            ${poster
                ? `<img src="${poster}" alt="영화 포스터">`
                : `<div class="no-award">포스터 없음</div>`
            }

            <div class="movie-info">
                <h2>${escapeHTML(movie.title)}</h2>
                <p>개봉일: ${escapeHTML(movie.release_date || "정보 없음")}</p>
                <p>평점: ${movie.vote_average || 0}</p>
                <p>${escapeHTML(movie.overview || "줄거리 정보가 없습니다.")}</p>
            </div>
        </div>
    `;
}

// 수상 정보 출력
function showAwards(movieId) {
    const movieAwards = awardData[movieId];

    if (!movieAwards) {
        awardResult.innerHTML = `
            <h2 class="award-title"> 수상 정보</h2>
            <div class="no-award">
                현재 등록된 수상 정보가 없습니다.
            </div>
        `;
        return;
    }

    let html = '<h2 class="award-title"> 수상 내역</h2>';

    movieAwards.awards.forEach(function(award) {
        html += `
            <div class="award-card">
                <h3>${escapeHTML(award.name)}</h3>
                <p>수상 연도: ${escapeHTML(award.year)}</p>
                <p>${escapeHTML(award.result)}</p>
            </div>
        `;
    });

    awardResult.innerHTML = html;
}

// 검색 버튼 클릭
searchBtn.addEventListener("click", searchMovie);

// Enter 키 검색
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchMovie();
    }
});
