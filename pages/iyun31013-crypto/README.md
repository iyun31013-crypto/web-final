# FILMLOG
<!-- TODO README: 맨 위 제목(사이트 이름), 아래 목록과 표를 내 사이트에 맞게 채우기 -->
- 한 줄 소개 : 영화의 수상받은 상들을 알고 싶을 때 손쉽게 검색하는 페이지
- 만든 사람 : 이윤(iyun31013-crypto)
- 사이트 주소 : https://iyun31013-crypto.github.io/web-final/
- 저장소 주소 : https://github.com/iyun31013-crypto/web-final
- Velog 글 : https://velog.io/@leey2651051/posts
- 키 관리 : 키는 keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css |TMDB에서의 국내 상영작을 카드로 보여줌. 영화의 제목을 검색하고 평점순,최신 개봉순,제목 가나다순으로 정렬할 수 있음. 찜 추가·해제와 전체 삭제를 지원 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | KOBIS의 국내 박스오피스 순위를 보여 준다. 영화별 개봉일, 당일·누적 관객 수, 순위 변덩 확인 가능.|
| 상세 | detail.html, detail.js, detail.css |보드에 선택한 영화의 개봉일,포스터, 장르, 평점, 상영시간, 줄거리를 보여줌. |
| 플러스원 | pages/iyun31013-crypto/ |영화 제목을 검색하면 해당 영화의 포스터와 날짜 등을 볼 수 있다. 영화별 아카데미, 골든글로브 등 주요 시상식의 수상 연도와 수상 부문을 확인할 수 있다. |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | The Movie DataBase | https://api.themoviedb.org/3/search/movie?api_key=KEY&query=영화제목 | TMDB_KEY | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 | https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=YYYYMMDD) | KOBIS_KEY | 박스오피스 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 완성 | 보드 페이지에 접속하여 현재 상영 중인 영화 목록 확인 |
| 2 요청을 바꾸는 검색 | 완성 | 보드 검색창에 영화 제목을 입력하고 클릭 |
| 3 정렬 3가지 | 완성 | 보드 페이지의 정렬 선택 메뉴에서 제목 가나다순과 평점순, 최신개봉순 변경 |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 영화 카드를 클릭하여 상세 페이지에서 장르와 상영시간 확인 |
| 5 찜과 찜 모두 지우기 | 완성 | 보드 페이지에서 하트 버튼으로 찜하고 전체 삭제 버튼 클릭 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | 박스오피스 페이지에서 순위와 영화 포스터 확인 |
| 7 플러스원 페이지(키가 필요한 API) | 완성 | 플러스원 페이지에서 원하는 색상을 입력하거나 버튼을 눌러 영화 추천 확인 |
| 도전 과제(했다면 이름) | 없음 | github 사이트 |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
|sso1126 |https://sso1126.github.io/web-final/pages/sso1126/ |
|kimkisongasd7-droid|https://kimkisongasd7-droid.github.io/web-final/pages/kimkisongasd7-droid/ |
|junwoo7420-tech |https://junwoo7420-tech.github.io/web-final/pages/junwoo7420/index.html |
|hagg0707 |https://hagg0707.github.io/web-final/pages/hagg0707/index.html |
|tpjgmjwgddp-dot |https://tpjgmjwgddp-dot.github.io/web-final/pages/tpjgmjwgddp-dot/ |
|2651017|https://2651017.github.io/web-final/pages/2651017/|
|yodihtini |https://yodihtini.github.io/web-final/pages/yodihtini/|
|nan041768-ui |https://nan041768-ui.github.io/web-final/pages/nan041768-ui/ |
|030-4aud | https://030-4aud.github.io/web-final/pages/030-4aud/|
| chob334-cpu|https://chob334-cpu.github.io/web-final/pages/chob334-cpu/ |
|binbin-ai |https://binbin-ai.github.io/web-final/pages/binbin-ai/index.html |
|jsaen1904 | https://jsaen1904.github.io/web-final/plan/pages/jsaen1904/|
|jungshyeok | https://jungshyeok.github.io/web-final/pages/jungshyeok/index.html|
|kimss07 |https://kimss07.github.io/web-final/pages/kimss07/ |
| yoooooong05|https://yoooooong05.github.io/web-final/ |


받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
|sso1126| ChromaCel |https://sso1126.github.io/web-final/pages/sso1126/ |
|hagg0707| 영화 플러스원 |https://hagg0707.github.io/web-final/pages/hagg0707/index.html |
|junwoo7420-tech|랜덤 영화 추천 |https://junwoo7420-tech.github.io/web-final/pages/junwoo7420/index.html |
| kimkisongasd7-droid .| 애니북 아카이브|https://kimkisongasd7-droid.github.io/web-final/pages/kimkisongasd7-droid/ |
|tpjgmjwgddp-dot|하루 영양 |https://tpjgmjwgddp-dot.github.io/web-final/pages/tpjgmjwgddp-dot/ |
| 2651017| 영화 OST·테마곡 아카이브|https://2651017.github.io/web-final/pages/2651017/|
|nan041768-ui|웹개발기초 전시관 |https://nan041768-ui.github.io/web-final/pages/nan041768-ui/ |
|030-4aud|영화 플러스원 | https://030-4aud.github.io/web-final/pages/030-4aud/|
| yodihtini |만화방 |https://yodihtini.github.io/web-final/pages/yodihtini/|
| chob334-cpu|자리요|https://chob334-cpu.github.io/web-final/pages/chob334-cpu/ |
| yoooooong05|영화 플러스원|https://yoooooong05.github.io/web-final/ |
|binbin-ai|개봉일에 어떤 사건이? |https://binbin-ai.github.io/web-final/pages/binbin-ai/index.html |
|jsaen1904|영화와 무비 푸드 | https://jsaen1904.github.io/web-final/plan/pages/jsaen1904/|
|jungshyeok|시네필의 영화 한 편 | https://jungshyeok.github.io/web-final/pages/jungshyeok/index.html|
|kimss07|영화 플러스원 |https://kimss07.github.io/web-final/pages/kimss07/ |



## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :추가로 개선하면 좋을 것 같은 부분은 검색 결과를 보여주는 과정에서 사용자 편의성을 조금 더 고려하는 것입니다. 검색 결과가 없는 경우에는 관련 안내 문구를 제공하고, 검색어를 입력하지 않은 상태에서 검색 버튼을 눌렀을 때도 적절한 메시지를 보여준다면 더욱 완성도 높은 페이지가 될 것 같습니다. 또한 영화의 수상 기록을 보여줄 때 시상식 이름이나 수상 연도, 수상 부문 등을 구분해서 표시하면 정보를 확인하기에도 편리할 것 같습니다.
- 고친 것 1개 :영화 검색 시 검색어를 입력하지 않거나 검색 결과가 없는 경우 안내 메시지가 표시되도록 개선하였다. 또한 영화의 수상 정보를 시상식 이름, 수상 연도, 수상 부문별로 구분하여 사용자가 보다 편리하게 확인할 수 있도록 수정하였다.

## 생성형 AI 사용 내역 (없으면 "없음") 있음
| 날짜 | 질문 요지 | 답변 요약 | 채택 여부 | 관련 파일 |
|---|---|---|---|---|
| 2026-12-02 | 영화 포스터와 상세 정보가 카드 영역에 맞게 표시되도록 수정하는 방법 | CSS를 활용하여 영화 카드의 크기와 텍스트 배치를 조정하는 방법을 안내함. | 채택 | `style.css, index.html` |
| 2026-12-07 | 긴 영화 제목과 한 줄 감상이 카드 영역을 벗어나는 현상 해결 | 텍스트 줄바꿈과 영역별 여백을 조정하여 콘텐츠가 카드 안에 표시되도록 개선함. | 채택 | `style.css` |
| 2026-12-09 | 영화 페이지 실행 시 발생하는 화면 구성 오류 해결 | Visual Studio Code에서 HTML 요소와 CSS 연결 상태를 점검하고 화면 표시 오류의 수정 방법을 안내함. | 채택 | `index.html, style.css` |
| 2026-12-10 | 영화 검색 결과가 화면에 정상적으로 출력되지 않는 문제 해결 |CSS를 수정하여 영화 검색 결과의 정렬과 카드 간격을 조정하고 가독성을 높이는 방법을 안내함.  | 채택 | `style.css, index.html` |
| 2026-12-13 | 영화 검색 결과가 없을 때 안내하고 수상 내역을 구분하는 기능 추가 | 검색어 미입력 및 검색 결과 없음에 대한 안내를 추가하고 시상식, 수상 연도, 수상 부문을 구분하여 표시하도록 개선함. | 채택 | `app.js, style.css` |
