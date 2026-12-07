# korean-biz-detail — 사업자 상세정보 조회 (Korean business detail lookup)

[![npm](https://img.shields.io/npm/v/korean-biz-detail.svg)](https://www.npmjs.com/package/korean-biz-detail) [![license](https://img.shields.io/npm/l/korean-biz-detail.svg)](LICENSE)

**사업자등록번호로 사업자 상태·상세 정보를 조회하는 Node.js 라이브러리.** Look up Korean business registration status and details by business number.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-biz-detail
```

```js
const { lookupBizDetail } = require('korean-biz-detail');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await lookupBizDetail({ biz_no: 'sample-biz_no' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-detail)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await lookupBizDetail({ biz_no: 'sample-biz_no' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `lookupBizDetail()` | 사업자 상세정보 조회 | 60P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `lookupBizDetail(input, options?)` — 사업자 상세정보 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | string | 필수 | 사업자등록번호 숫자 10자리입니다. 하이픈 없이 보냅니다. 예: `1234567890`. |
| `financial_info` | string | 선택 | `Y`이면 법인의 기업재무정보를 `data.기업재무정보`에 함께 담습니다. 생략하거나 `Y`가 아니면 이 필드가 없습니다. 법인 사업자만 제공되며 추가 요금은 없습니다. |

응답 예시:

```json
{
  "data": {
    "회사명": "주식회사 예시",
    "사업자등록번호": "1234567890",
    "법인등록번호": "110111-1234567",
    "통신판매업번호": "2024-서울중구-0123",
    "사업자상태": "계속사업자",
    "과세유형": "부가가치세 일반과세자",
    "폐업일": "",
    "대표명": "홍길동",
    "설립일": "2017-06-07",
    "업종": "정보통신업",
    "업태": "시스템 소프트웨어 개발 및 공급업",
    "종목": "",
    "전화번호": "02-1234-5678",
    "우편번호": "04524",
    "지번주소": "서울특별시 중구 태평로1가 31",
    "도로명주소": "서울특별시 중구 세종대로 110",
    "등기상호": "주식회사 예시",
    "등기주소": "서울특별시 중구 세종대로 110",
    "등기상태": "살아있는 등기",
    "등기소": "서울중앙지방법원 등기국",
    "위도": "",
    "경도": "",
    "직원수": "12",
    "상세정보확보": "Y",
    "사업자상태코드": "01",
    "과세유형코드": "01",
    "통판_법인등록번호": "110111-1234567",
    "통판_운영상태": "정상영업",
    "통판_법인명": "주식회사 예시",
    "통판_인허가번호": "2024-서울중구-0123",
    "통판_신고기관": "서울특별시 중구",
    "통판_시도": "서울특별시",
    "통판_소재지주소": "서울특별시 중구 태평로1가 31",
    "통판_도로명주소": "서울특별시 중구 세종대로 110",
    "통판_대표자명": "홍길동",
    "통판_대표자이메일": "user@example.com",
    "통판_신고일자": "2024-01-15",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 206,
    "pl_id": 9734570
  }
}
```

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**휴업·폐업 여부도 알 수 있나요?**

응답의 사업자 상태 항목으로 계속·휴업·폐업 여부를 확인할 수 있습니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

**먼저 요금 없이 확인할 수 있나요?**

`{ test: true }` 옵션으로 요금 없는 고정 응답을 받아 연동을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-venture-check | [npm](https://www.npmjs.com/package/korean-venture-check) | [GitHub](https://github.com/lead788/korean-venture-check) |
| korean-corp-finance | [npm](https://www.npmjs.com/package/korean-corp-finance) | [GitHub](https://github.com/lead788/korean-corp-finance) |
| korean-biz-registration-cert | [npm](https://www.npmjs.com/package/korean-biz-registration-cert) | [GitHub](https://github.com/lead788/korean-biz-registration-cert) |

## 링크

- [개발가이드](https://apick.app/dev_guide/biz_detail?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-detail)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-biz-detail)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
