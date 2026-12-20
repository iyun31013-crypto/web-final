```markdown
# 페이지 이름
- 한 줄 소개 :영화를 보면서 먹을 음식들의 레시피를 찾는 페이지
- 만든 사람 : jsaen1904

## 쓰는 API
| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
|  식품의약품안전처 조리식품의 레시피 DB | 식품의약품안전처 | https://openapi.foodsafetykorea.go.kr/api/KEY=/COOKRCP01/JSON/1/5 | DATA_GO_KR_KEY | 공공데이터포털, 신청 후 바로 승인 |

## 가져가는 법(받는 사람이 할 일)
1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다:<br>{ id: "만든사람아이디", name: "페이지 이름" },
3. 키는 이 폴더의 keys.js(만든 사람의 키)에 있어 따로 할 일이 없습니다.

## 출처
- (API 제공기관, 이용 조건, 이미지 출처)
```