export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface LookupBizDetailInput {
	/** 사업자등록번호 숫자 10자리입니다. 하이픈 없이 보냅니다. 예: `1234567890`. */
	biz_no: string;
	/** `Y`이면 법인의 기업재무정보를 `data.기업재무정보`에 함께 담습니다. 생략하거나 `Y`가 아니면 이 필드가 없습니다. 법인 사업자만 제공되며 추가 요금은 없습니다. */
	financial_info?: string;
}
/** 사업자 상세정보 조회 */
export function lookupBizDetail(input: LookupBizDetailInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	lookupBizDetail(input: LookupBizDetailInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof lookupBizDetail;
export default main;
