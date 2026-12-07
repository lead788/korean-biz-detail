'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	lookupBizDetail: { path: "/rest/biz_detail", method: "POST" },
};

/** 사업자 상세정보 조회 */
function lookupBizDetail(input, options) {
	return request(OPS.lookupBizDetail, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		lookupBizDetail: bind(lookupBizDetail),
	};
}

module.exports = lookupBizDetail;
module.exports.default = lookupBizDetail;
Object.assign(module.exports, { lookupBizDetail, createClient, ApickError });
