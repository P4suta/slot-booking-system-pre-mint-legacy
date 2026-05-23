import { N as writable, pt as __exportAll } from "./index-server.js";
import "./index-server2.js";
import { n as getLocale } from "./runtime.js";
//#region src/paraglide/messages/error_invalidphonelast43.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Invalidphonelast43Inputs */
var ja_error_invalidphonelast43 = () => {
	return `電話番号末尾 4 桁の形式が正しくありません`;
};
var en_error_invalidphonelast43 = () => {
	return `Phone last-4 digits are not in the expected format`;
};
/**
* | output |
* | --- |
* | "Phone last-4 digits are not in the expected format" |
*
* @param {Error_Invalidphonelast43Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_invalidphonelast43 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_invalidphonelast43(inputs);
	return en_error_invalidphonelast43(inputs);
});
//#endregion
//#region src/paraglide/messages/error_invalidnamekana3.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Invalidnamekana3Inputs */
var ja_error_invalidnamekana3 = () => {
	return `お名前 (カタカナ) の形式が正しくありません`;
};
var en_error_invalidnamekana3 = () => {
	return `Name (kana) is not in the expected format`;
};
/**
* | output |
* | --- |
* | "Name (kana) is not in the expected format" |
*
* @param {Error_Invalidnamekana3Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_invalidnamekana3 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_invalidnamekana3(inputs);
	return en_error_invalidnamekana3(inputs);
});
//#endregion
//#region src/paraglide/messages/error_invalidfreetext3.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Invalidfreetext3Inputs */
var ja_error_invalidfreetext3 = () => {
	return `ご相談内容は 200 文字以内で入力してください`;
};
var en_error_invalidfreetext3 = () => {
	return `Note must be 200 characters or fewer`;
};
/**
* | output |
* | --- |
* | "Note must be 200 characters or fewer" |
*
* @param {Error_Invalidfreetext3Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_invalidfreetext3 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_invalidfreetext3(inputs);
	return en_error_invalidfreetext3(inputs);
});
//#endregion
//#region src/paraglide/messages/error_invalidbusinesstimezone4.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Invalidbusinesstimezone4Inputs */
var ja_error_invalidbusinesstimezone4 = () => {
	return `タイムゾーンの指定が正しくありません`;
};
var en_error_invalidbusinesstimezone4 = () => {
	return `Time zone is not valid`;
};
/**
* | output |
* | --- |
* | "Time zone is not valid" |
*
* @param {Error_Invalidbusinesstimezone4Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_invalidbusinesstimezone4 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_invalidbusinesstimezone4(inputs);
	return en_error_invalidbusinesstimezone4(inputs);
});
//#endregion
//#region src/paraglide/messages/error_invalidentityid3.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Invalidentityid3Inputs */
var ja_error_invalidentityid3 = () => {
	return `ID の形式が正しくありません`;
};
var en_error_invalidentityid3 = () => {
	return `Identifier is not in the expected format`;
};
/**
* | output |
* | --- |
* | "Identifier is not in the expected format" |
*
* @param {Error_Invalidentityid3Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_invalidentityid3 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_invalidentityid3(inputs);
	return en_error_invalidentityid3(inputs);
});
//#endregion
//#region src/paraglide/messages/error_invalidlane2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Invalidlane2Inputs */
var ja_error_invalidlane2 = () => {
	return `レーンの指定が正しくありません`;
};
var en_error_invalidlane2 = () => {
	return `Lane is not a valid value`;
};
/**
* | output |
* | --- |
* | "Lane is not a valid value" |
*
* @param {Error_Invalidlane2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_invalidlane2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_invalidlane2(inputs);
	return en_error_invalidlane2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_invalidbody2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Invalidbody2Inputs */
var ja_error_invalidbody2 = () => {
	return `送信内容に不備があります`;
};
var en_error_invalidbody2 = () => {
	return `The submitted form has invalid fields`;
};
/**
* | output |
* | --- |
* | "The submitted form has invalid fields" |
*
* @param {Error_Invalidbody2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_invalidbody2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_invalidbody2(inputs);
	return en_error_invalidbody2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_invalidpayload2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Invalidpayload2Inputs */
var ja_error_invalidpayload2 = () => {
	return `送信データの形式が正しくありません`;
};
var en_error_invalidpayload2 = () => {
	return `Submitted payload could not be parsed`;
};
/**
* | output |
* | --- |
* | "Submitted payload could not be parsed" |
*
* @param {Error_Invalidpayload2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_invalidpayload2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_invalidpayload2(inputs);
	return en_error_invalidpayload2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_missingstaffcapability3.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Missingstaffcapability3Inputs */
var ja_error_missingstaffcapability3 = () => {
	return `スタッフ権限が確認できません`;
};
var en_error_missingstaffcapability3 = () => {
	return `Staff capability could not be verified`;
};
/**
* | output |
* | --- |
* | "Staff capability could not be verified" |
*
* @param {Error_Missingstaffcapability3Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_missingstaffcapability3 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_missingstaffcapability3(inputs);
	return en_error_missingstaffcapability3(inputs);
});
//#endregion
//#region src/paraglide/messages/error_ticketnotfound3.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Ticketnotfound3Inputs */
var ja_error_ticketnotfound3 = () => {
	return `整理券が見つかりませんでした`;
};
var en_error_ticketnotfound3 = () => {
	return `Ticket not found`;
};
/**
* | output |
* | --- |
* | "Ticket not found" |
*
* @param {Error_Ticketnotfound3Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_ticketnotfound3 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_ticketnotfound3(inputs);
	return en_error_ticketnotfound3(inputs);
});
//#endregion
//#region src/paraglide/messages/error_phonemismatch2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Phonemismatch2Inputs */
var ja_error_phonemismatch2 = () => {
	return `お名前または電話番号末尾 4 桁が一致しません`;
};
var en_error_phonemismatch2 = () => {
	return `Name or phone last-4 digits do not match`;
};
/**
* | output |
* | --- |
* | "Name or phone last-4 digits do not match" |
*
* @param {Error_Phonemismatch2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_phonemismatch2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_phonemismatch2(inputs);
	return en_error_phonemismatch2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_queueempty2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Queueempty2Inputs */
var ja_error_queueempty2 = () => {
	return `現在お待ちの方はいません`;
};
var en_error_queueempty2 = () => {
	return `No-one is currently waiting`;
};
/**
* | output |
* | --- |
* | "No-one is currently waiting" |
*
* @param {Error_Queueempty2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_queueempty2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_queueempty2(inputs);
	return en_error_queueempty2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_alreadycancelled2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Alreadycancelled2Inputs */
var ja_error_alreadycancelled2 = () => {
	return `この整理券はすでにキャンセル済みです`;
};
var en_error_alreadycancelled2 = () => {
	return `This ticket has already been cancelled`;
};
/**
* | output |
* | --- |
* | "This ticket has already been cancelled" |
*
* @param {Error_Alreadycancelled2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_alreadycancelled2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_alreadycancelled2(inputs);
	return en_error_alreadycancelled2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_alreadycompleted2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Alreadycompleted2Inputs */
var ja_error_alreadycompleted2 = () => {
	return `この整理券はすでに対応完了しています`;
};
var en_error_alreadycompleted2 = () => {
	return `This ticket has already been served`;
};
/**
* | output |
* | --- |
* | "This ticket has already been served" |
*
* @param {Error_Alreadycompleted2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_alreadycompleted2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_alreadycompleted2(inputs);
	return en_error_alreadycompleted2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_alreadynoshow3.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Alreadynoshow3Inputs */
var ja_error_alreadynoshow3 = () => {
	return `この整理券は不在として取り消されました`;
};
var en_error_alreadynoshow3 = () => {
	return `This ticket is recorded as a no-show`;
};
/**
* | output |
* | --- |
* | "This ticket is recorded as a no-show" |
*
* @param {Error_Alreadynoshow3Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_alreadynoshow3 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_alreadynoshow3(inputs);
	return en_error_alreadynoshow3(inputs);
});
//#endregion
//#region src/paraglide/messages/error_invalidstatetransition3.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Invalidstatetransition3Inputs */
var ja_error_invalidstatetransition3 = () => {
	return `現在の状態ではこの操作はできません`;
};
var en_error_invalidstatetransition3 = () => {
	return `This operation cannot be performed in the current state`;
};
/**
* | output |
* | --- |
* | "This operation cannot be performed in the current state" |
*
* @param {Error_Invalidstatetransition3Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_invalidstatetransition3 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_invalidstatetransition3(inputs);
	return en_error_invalidstatetransition3(inputs);
});
//#endregion
//#region src/paraglide/messages/error_insufficientcapability2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Insufficientcapability2Inputs */
var ja_error_insufficientcapability2 = () => {
	return `この操作を行う権限がありません`;
};
var en_error_insufficientcapability2 = () => {
	return `You do not have permission to perform this operation`;
};
/**
* | output |
* | --- |
* | "You do not have permission to perform this operation" |
*
* @param {Error_Insufficientcapability2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_insufficientcapability2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_insufficientcapability2(inputs);
	return en_error_insufficientcapability2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_lanemismatch2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Lanemismatch2Inputs */
var ja_error_lanemismatch2 = () => {
	return `予約以外の整理券ではこの操作はできません`;
};
var en_error_lanemismatch2 = () => {
	return `This action is only available on reservation tickets`;
};
/**
* | output |
* | --- |
* | "This action is only available on reservation tickets" |
*
* @param {Error_Lanemismatch2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_lanemismatch2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_lanemismatch2(inputs);
	return en_error_lanemismatch2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_slotfull2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Slotfull2Inputs */
var ja_error_slotfull2 = () => {
	return `選択した時間枠は満席です。 別の時間をお選びください`;
};
var en_error_slotfull2 = () => {
	return `The selected time slot is full. Please choose another time.`;
};
/**
* | output |
* | --- |
* | "The selected time slot is full. Please choose another time." |
*
* @param {Error_Slotfull2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_slotfull2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_slotfull2(inputs);
	return en_error_slotfull2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_slotinpast3.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Slotinpast3Inputs */
var ja_error_slotinpast3 = () => {
	return `過去の時間は選択できません`;
};
var en_error_slotinpast3 = () => {
	return `Cannot select a time in the past`;
};
/**
* | output |
* | --- |
* | "Cannot select a time in the past" |
*
* @param {Error_Slotinpast3Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_slotinpast3 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_slotinpast3(inputs);
	return en_error_slotinpast3(inputs);
});
//#endregion
//#region src/paraglide/messages/error_appointmentrequiredforreservationlane5.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Appointmentrequiredforreservationlane5Inputs */
var ja_error_appointmentrequiredforreservationlane5 = () => {
	return `予約には時間指定が必要です`;
};
var en_error_appointmentrequiredforreservationlane5 = () => {
	return `An appointment time is required for the reservation lane`;
};
/**
* | output |
* | --- |
* | "An appointment time is required for the reservation lane" |
*
* @param {Error_Appointmentrequiredforreservationlane5Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_appointmentrequiredforreservationlane5 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_appointmentrequiredforreservationlane5(inputs);
	return en_error_appointmentrequiredforreservationlane5(inputs);
});
//#endregion
//#region src/paraglide/messages/error_checkintooearly4.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Checkintooearly4Inputs */
var ja_error_checkintooearly4 = () => {
	return `受付開始時刻まで少々お待ちください`;
};
var en_error_checkintooearly4 = () => {
	return `Please wait until the check-in window opens`;
};
/**
* | output |
* | --- |
* | "Please wait until the check-in window opens" |
*
* @param {Error_Checkintooearly4Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_checkintooearly4 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_checkintooearly4(inputs);
	return en_error_checkintooearly4(inputs);
});
//#endregion
//#region src/paraglide/messages/error_aggregatenotfound3.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Aggregatenotfound3Inputs */
var ja_error_aggregatenotfound3 = () => {
	return `整理券データが見つかりませんでした`;
};
var en_error_aggregatenotfound3 = () => {
	return `Ticket data not found`;
};
/**
* | output |
* | --- |
* | "Ticket data not found" |
*
* @param {Error_Aggregatenotfound3Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_aggregatenotfound3 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_aggregatenotfound3(inputs);
	return en_error_aggregatenotfound3(inputs);
});
//#endregion
//#region src/paraglide/messages/error_concurrency1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Concurrency1Inputs */
var ja_error_concurrency1 = () => {
	return `他の操作と競合しました。 もう一度お試しください`;
};
var en_error_concurrency1 = () => {
	return `Conflicted with another operation. Please try again`;
};
/**
* | output |
* | --- |
* | "Conflicted with another operation. Please try again" |
*
* @param {Error_Concurrency1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_concurrency1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_concurrency1(inputs);
	return en_error_concurrency1(inputs);
});
//#endregion
//#region src/paraglide/messages/error_storage1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Storage1Inputs */
var ja_error_storage1 = () => {
	return `サーバ側でエラーが発生しました。 しばらくしてから再度お試しください`;
};
var en_error_storage1 = () => {
	return `A server-side error occurred. Please try again shortly`;
};
/**
* | output |
* | --- |
* | "A server-side error occurred. Please try again shortly" |
*
* @param {Error_Storage1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_storage1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_storage1(inputs);
	return en_error_storage1(inputs);
});
//#endregion
//#region src/paraglide/messages/error_ratelimited2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Ratelimited2Inputs */
var ja_error_ratelimited2 = () => {
	return `リクエストが集中しています。 少し時間をおいてからお試しください`;
};
var en_error_ratelimited2 = () => {
	return `Too many requests — please wait a moment and try again`;
};
/**
* | output |
* | --- |
* | "Too many requests — please wait a moment and try again" |
*
* @param {Error_Ratelimited2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_ratelimited2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_ratelimited2(inputs);
	return en_error_ratelimited2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_networkerror2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Networkerror2Inputs */
var ja_error_networkerror2 = () => {
	return `ネットワーク接続を確認してください`;
};
var en_error_networkerror2 = () => {
	return `Please check your network connection`;
};
/**
* | output |
* | --- |
* | "Please check your network connection" |
*
* @param {Error_Networkerror2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_networkerror2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_networkerror2(inputs);
	return en_error_networkerror2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_invalidenvelope2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_Invalidenvelope2Inputs */
var ja_error_invalidenvelope2 = () => {
	return `サーバの応答を解釈できませんでした`;
};
var en_error_invalidenvelope2 = () => {
	return `The server response could not be interpreted`;
};
/**
* | output |
* | --- |
* | "The server response could not be interpreted" |
*
* @param {Error_Invalidenvelope2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_invalidenvelope2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_invalidenvelope2(inputs);
	return en_error_invalidenvelope2(inputs);
});
//#endregion
//#region src/paraglide/messages/error_unknown.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Error_UnknownInputs */
var ja_error_unknown = () => {
	return `想定外のエラーが発生しました`;
};
var en_error_unknown = () => {
	return `An unexpected error occurred`;
};
/**
* | output |
* | --- |
* | "An unexpected error occurred" |
*
* @param {Error_UnknownInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var error_unknown = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_error_unknown(inputs);
	return en_error_unknown(inputs);
});
//#endregion
//#region src/paraglide/messages/lane_walkin1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Lane_Walkin1Inputs */
var ja_lane_walkin1 = () => {
	return `通常`;
};
var en_lane_walkin1 = () => {
	return `Walk-in`;
};
/**
* | output |
* | --- |
* | "Walk-in" |
*
* @param {Lane_Walkin1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var lane_walkin1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_lane_walkin1(inputs);
	return en_lane_walkin1(inputs);
});
//#endregion
//#region src/paraglide/messages/lane_priority.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Lane_PriorityInputs */
var ja_lane_priority = () => {
	return `優先`;
};
var en_lane_priority = () => {
	return `Priority`;
};
/**
* | output |
* | --- |
* | "Priority" |
*
* @param {Lane_PriorityInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var lane_priority = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_lane_priority(inputs);
	return en_lane_priority(inputs);
});
//#endregion
//#region src/paraglide/messages/lane_reservation.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Lane_ReservationInputs */
var ja_lane_reservation = () => {
	return `予約`;
};
var en_lane_reservation = () => {
	return `Reservation`;
};
/**
* | output |
* | --- |
* | "Reservation" |
*
* @param {Lane_ReservationInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var lane_reservation = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_lane_reservation(inputs);
	return en_lane_reservation(inputs);
});
//#endregion
//#region src/paraglide/messages/state_waiting1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} State_Waiting1Inputs */
var ja_state_waiting1 = () => {
	return `お待ちください`;
};
var en_state_waiting1 = () => {
	return `Waiting`;
};
/**
* | output |
* | --- |
* | "Waiting" |
*
* @param {State_Waiting1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var state_waiting1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_state_waiting1(inputs);
	return en_state_waiting1(inputs);
});
//#endregion
//#region src/paraglide/messages/state_called1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} State_Called1Inputs */
var ja_state_called1 = () => {
	return `呼ばれました`;
};
var en_state_called1 = () => {
	return `Called`;
};
/**
* | output |
* | --- |
* | "Called" |
*
* @param {State_Called1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var state_called1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_state_called1(inputs);
	return en_state_called1(inputs);
});
//#endregion
//#region src/paraglide/messages/state_served1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} State_Served1Inputs */
var ja_state_served1 = () => {
	return `対応完了`;
};
var en_state_served1 = () => {
	return `Served`;
};
/**
* | output |
* | --- |
* | "Served" |
*
* @param {State_Served1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var state_served1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_state_served1(inputs);
	return en_state_served1(inputs);
});
//#endregion
//#region src/paraglide/messages/state_noshow2.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} State_Noshow2Inputs */
var ja_state_noshow2 = () => {
	return `キャンセル扱い (時間切れ)`;
};
var en_state_noshow2 = () => {
	return `No-show (timed out)`;
};
/**
* | output |
* | --- |
* | "No-show (timed out)" |
*
* @param {State_Noshow2Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var state_noshow2 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_state_noshow2(inputs);
	return en_state_noshow2(inputs);
});
//#endregion
//#region src/paraglide/messages/state_cancelled1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} State_Cancelled1Inputs */
var ja_state_cancelled1 = () => {
	return `キャンセル済`;
};
var en_state_cancelled1 = () => {
	return `Cancelled`;
};
/**
* | output |
* | --- |
* | "Cancelled" |
*
* @param {State_Cancelled1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var state_cancelled1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_state_cancelled1(inputs);
	return en_state_cancelled1(inputs);
});
//#endregion
//#region src/paraglide/messages/empty_calling.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Empty_CallingInputs */
var ja_empty_calling = () => {
	return `呼び出し中の方はいません`;
};
var en_empty_calling = () => {
	return `No-one is being called right now`;
};
/**
* | output |
* | --- |
* | "No-one is being called right now" |
*
* @param {Empty_CallingInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var empty_calling = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_empty_calling(inputs);
	return en_empty_calling(inputs);
});
//#endregion
//#region src/paraglide/messages/empty_serving.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Empty_ServingInputs */
var ja_empty_serving = () => {
	return `対応中の方はいません`;
};
var en_empty_serving = () => {
	return `No-one is currently being served`;
};
/**
* | output |
* | --- |
* | "No-one is currently being served" |
*
* @param {Empty_ServingInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var empty_serving = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_empty_serving(inputs);
	return en_empty_serving(inputs);
});
//#endregion
//#region src/paraglide/messages/empty_waiting.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Empty_WaitingInputs */
var ja_empty_waiting = () => {
	return `お待ちの方はいません`;
};
var en_empty_waiting = () => {
	return `No-one is currently waiting`;
};
/**
* | output |
* | --- |
* | "No-one is currently waiting" |
*
* @param {Empty_WaitingInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var empty_waiting = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_empty_waiting(inputs);
	return en_empty_waiting(inputs);
});
//#endregion
//#region src/paraglide/messages/empty_terminal.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Empty_TerminalInputs */
var ja_empty_terminal = () => {
	return `履歴に表示できる整理券はまだありません`;
};
var en_empty_terminal = () => {
	return `No completed tickets to show yet`;
};
/**
* | output |
* | --- |
* | "No completed tickets to show yet" |
*
* @param {Empty_TerminalInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var empty_terminal = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_empty_terminal(inputs);
	return en_empty_terminal(inputs);
});
//#endregion
//#region src/paraglide/messages/empty_byhandle4041.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Empty_Byhandle4041Inputs */
var ja_empty_byhandle4041 = () => {
	return `その情報の整理券が見つかりませんでした`;
};
var en_empty_byhandle4041 = () => {
	return `We could not find a ticket matching that information`;
};
/**
* | output |
* | --- |
* | "We could not find a ticket matching that information" |
*
* @param {Empty_Byhandle4041Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var empty_byhandle4041 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_empty_byhandle4041(inputs);
	return en_empty_byhandle4041(inputs);
});
//#endregion
//#region src/paraglide/messages/empty_slotpicker1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Empty_Slotpicker1Inputs */
var ja_empty_slotpicker1 = () => {
	return `この日に空いている時間枠はありません`;
};
var en_empty_slotpicker1 = () => {
	return `No available time slots on this day`;
};
/**
* | output |
* | --- |
* | "No available time slots on this day" |
*
* @param {Empty_Slotpicker1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var empty_slotpicker1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_empty_slotpicker1(inputs);
	return en_empty_slotpicker1(inputs);
});
//#endregion
//#region src/paraglide/messages/loading_ticket.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Loading_TicketInputs */
var ja_loading_ticket = () => {
	return `整理券情報を取得しています…`;
};
var en_loading_ticket = () => {
	return `Loading ticket information…`;
};
/**
* | output |
* | --- |
* | "Loading ticket information…" |
*
* @param {Loading_TicketInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var loading_ticket = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_loading_ticket(inputs);
	return en_loading_ticket(inputs);
});
//#endregion
//#region src/paraglide/messages/loading_revalidate.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Loading_RevalidateInputs */
var ja_loading_revalidate = () => {
	return `最新の状況を確認しています…`;
};
var en_loading_revalidate = () => {
	return `Refreshing latest status…`;
};
/**
* | output |
* | --- |
* | "Refreshing latest status…" |
*
* @param {Loading_RevalidateInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var loading_revalidate = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_loading_revalidate(inputs);
	return en_loading_revalidate(inputs);
});
//#endregion
//#region src/paraglide/messages/loading_reschedule.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Loading_RescheduleInputs */
var ja_loading_reschedule = () => {
	return `予約時刻を変更しています…`;
};
var en_loading_reschedule = () => {
	return `Updating your appointment time…`;
};
/**
* | output |
* | --- |
* | "Updating your appointment time…" |
*
* @param {Loading_RescheduleInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var loading_reschedule = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_loading_reschedule(inputs);
	return en_loading_reschedule(inputs);
});
//#endregion
//#region src/paraglide/messages/loading_slots.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Loading_SlotsInputs */
var ja_loading_slots = () => {
	return `空き枠を読み込んでいます…`;
};
var en_loading_slots = () => {
	return `Loading available time slots…`;
};
/**
* | output |
* | --- |
* | "Loading available time slots…" |
*
* @param {Loading_SlotsInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var loading_slots = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_loading_slots(inputs);
	return en_loading_slots(inputs);
});
//#endregion
//#region src/paraglide/messages/help_reschedule.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Help_RescheduleInputs */
var ja_help_reschedule = () => {
	return `予約時刻だけを変更できます。 お名前や電話番号を直したい場合は一度キャンセルして再度発券してください。`;
};
var en_help_reschedule = () => {
	return `Only the appointment time can be changed here. To correct your name or phone number, cancel the ticket and reissue.`;
};
/**
* | output |
* | --- |
* | "Only the appointment time can be changed here. To correct your name or phone number, cancel the ticket and reissue." |
*
* @param {Help_RescheduleInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var help_reschedule = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_help_reschedule(inputs);
	return en_help_reschedule(inputs);
});
//#endregion
//#region src/paraglide/messages/help_recoverhandle1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Help_Recoverhandle1Inputs */
var ja_help_recoverhandle1 = () => {
	return `お名前 (カタカナ) と電話番号末尾 4 桁で整理券に戻れます。`;
};
var en_help_recoverhandle1 = () => {
	return `Use your name (kana) and the last 4 digits of your phone number to return to your ticket.`;
};
/**
* | output |
* | --- |
* | "Use your name (kana) and the last 4 digits of your phone number to return to your ticket." |
*
* @param {Help_Recoverhandle1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var help_recoverhandle1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_help_recoverhandle1(inputs);
	return en_help_recoverhandle1(inputs);
});
//#endregion
//#region src/paraglide/messages/help_notifypermission1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Help_Notifypermission1Inputs */
var ja_help_notifypermission1 = () => {
	return `呼ばれたときに音と通知でお知らせします。 ブラウザの許可が必要です。`;
};
var en_help_notifypermission1 = () => {
	return `When you are called, we'll alert you with a sound and a notification. Browser permission is required.`;
};
/**
* | output |
* | --- |
* | "When you are called, we'll alert you with a sound and a notification. Browser permission is required." |
*
* @param {Help_Notifypermission1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var help_notifypermission1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_help_notifypermission1(inputs);
	return en_help_notifypermission1(inputs);
});
//#endregion
//#region src/paraglide/messages/help_slotpicker1.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Help_Slotpicker1Inputs */
var ja_help_slotpicker1 = () => {
	return `予約時刻は 30 分単位で選べます。`;
};
var en_help_slotpicker1 = () => {
	return `Appointments are 30-minute slots.`;
};
/**
* | output |
* | --- |
* | "Appointments are 30-minute slots." |
*
* @param {Help_Slotpicker1Inputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var help_slotpicker1 = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_help_slotpicker1(inputs);
	return en_help_slotpicker1(inputs);
});
//#endregion
//#region src/paraglide/messages/confirm_cancel_body.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Confirm_Cancel_BodyInputs */
var ja_confirm_cancel_body = () => {
	return `キャンセルすると整理券は無効になり、 列に並び直しが必要になります。 続けますか?`;
};
var en_confirm_cancel_body = () => {
	return `Cancelling will void this ticket and you'll need to queue again. Continue?`;
};
/**
* | output |
* | --- |
* | "Cancelling will void this ticket and you'll need to queue again. Continue?" |
*
* @param {Confirm_Cancel_BodyInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var confirm_cancel_body = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_confirm_cancel_body(inputs);
	return en_confirm_cancel_body(inputs);
});
//#endregion
//#region src/paraglide/messages/confirm_reschedule_body.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Confirm_Reschedule_BodyInputs */
var ja_confirm_reschedule_body = () => {
	return `現在の予約時刻を新しい時刻に変更します。 元の枠は解放されますが、 同じ整理券のまま新しい枠を取り直します。`;
};
var en_confirm_reschedule_body = () => {
	return `This will move your appointment to the new time. The original slot is released and a new one is reserved on the same ticket.`;
};
/**
* | output |
* | --- |
* | "This will move your appointment to the new time. The original slot is released and a new one is reserved on the same ticket." |
*
* @param {Confirm_Reschedule_BodyInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var confirm_reschedule_body = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_confirm_reschedule_body(inputs);
	return en_confirm_reschedule_body(inputs);
});
//#endregion
//#region src/paraglide/messages/reservation_modify_help.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Reservation_Modify_HelpInputs */
var ja_reservation_modify_help = () => {
	return `予約時刻はこのカードから変更できます。 その他の修正 (お名前など) は一度キャンセルしてから再度発券してください。`;
};
var en_reservation_modify_help = () => {
	return `You can change the appointment time from this card. To correct other details (such as your name), cancel and reissue the ticket.`;
};
/**
* | output |
* | --- |
* | "You can change the appointment time from this card. To correct other details (such as your name), cancel and reissue the ticket." |
*
* @param {Reservation_Modify_HelpInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var reservation_modify_help = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_reservation_modify_help(inputs);
	return en_reservation_modify_help(inputs);
});
//#endregion
//#region src/paraglide/messages/notify_permission_question.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notify_Permission_QuestionInputs */
var ja_notify_permission_question = () => {
	return `呼ばれたときに通知を受け取りますか?`;
};
var en_notify_permission_question = () => {
	return `Would you like to be notified when you're called?`;
};
/**
* | output |
* | --- |
* | "Would you like to be notified when you're called?" |
*
* @param {Notify_Permission_QuestionInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var notify_permission_question = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_notify_permission_question(inputs);
	return en_notify_permission_question(inputs);
});
//#endregion
//#region src/paraglide/messages/notify_permission_help.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Notify_Permission_HelpInputs */
var ja_notify_permission_help = () => {
	return `音とバイブと画面通知でお知らせします。`;
};
var en_notify_permission_help = () => {
	return `We'll let you know with a sound, vibration, and a screen notification.`;
};
/**
* | output |
* | --- |
* | "We'll let you know with a sound, vibration, and a screen notification." |
*
* @param {Notify_Permission_HelpInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var notify_permission_help = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_notify_permission_help(inputs);
	return en_notify_permission_help(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_status_label.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Status_LabelInputs */
var ja_ws_status_label = () => {
	return `サーバ通信`;
};
var en_ws_status_label = () => {
	return `Server connection`;
};
/**
* | output |
* | --- |
* | "Server connection" |
*
* @param {Ws_Status_LabelInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_status_label = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_status_label(inputs);
	return en_ws_status_label(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_status_open.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Status_OpenInputs */
var ja_ws_status_open = () => {
	return `正常`;
};
var en_ws_status_open = () => {
	return `Connected`;
};
/**
* | output |
* | --- |
* | "Connected" |
*
* @param {Ws_Status_OpenInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_status_open = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_status_open(inputs);
	return en_ws_status_open(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_status_connecting.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Status_ConnectingInputs */
var ja_ws_status_connecting = () => {
	return `接続中…`;
};
var en_ws_status_connecting = () => {
	return `Connecting…`;
};
/**
* | output |
* | --- |
* | "Connecting…" |
*
* @param {Ws_Status_ConnectingInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_status_connecting = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_status_connecting(inputs);
	return en_ws_status_connecting(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_status_reconnecting.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Status_ReconnectingInputs */
var ja_ws_status_reconnecting = () => {
	return `再接続中…`;
};
var en_ws_status_reconnecting = () => {
	return `Reconnecting…`;
};
/**
* | output |
* | --- |
* | "Reconnecting…" |
*
* @param {Ws_Status_ReconnectingInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_status_reconnecting = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_status_reconnecting(inputs);
	return en_ws_status_reconnecting(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_status_closed.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Status_ClosedInputs */
var ja_ws_status_closed = () => {
	return `切断されています`;
};
var en_ws_status_closed = () => {
	return `Disconnected`;
};
/**
* | output |
* | --- |
* | "Disconnected" |
*
* @param {Ws_Status_ClosedInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_status_closed = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_status_closed(inputs);
	return en_ws_status_closed(inputs);
});
//#endregion
//#region src/paraglide/messages/numeral_label.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Numeral_LabelInputs */
var ja_numeral_label = () => {
	return `整理券番号`;
};
var en_numeral_label = () => {
	return `Ticket number`;
};
/**
* | output |
* | --- |
* | "Ticket number" |
*
* @param {Numeral_LabelInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var numeral_label = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_numeral_label(inputs);
	return en_numeral_label(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_alert_offline_title.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Alert_Offline_TitleInputs */
var ja_ws_alert_offline_title = () => {
	return `端末がオフラインです`;
};
var en_ws_alert_offline_title = () => {
	return `Your device is offline`;
};
/**
* | output |
* | --- |
* | "Your device is offline" |
*
* @param {Ws_Alert_Offline_TitleInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_alert_offline_title = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_alert_offline_title(inputs);
	return en_ws_alert_offline_title(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_alert_offline_body.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Alert_Offline_BodyInputs */
var ja_ws_alert_offline_body = () => {
	return `Wi-Fi の接続、 機内モード、 モバイルデータ通信の状態をご確認ください。 端末側の接続が回復すれば自動的に復帰します。`;
};
var en_ws_alert_offline_body = () => {
	return `Check Wi-Fi, airplane mode, or your mobile data. The page will reconnect automatically once the device is back online.`;
};
/**
* | output |
* | --- |
* | "Check Wi-Fi, airplane mode, or your mobile data. The page will reconnect automatically once the device is back online." |
*
* @param {Ws_Alert_Offline_BodyInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_alert_offline_body = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_alert_offline_body(inputs);
	return en_ws_alert_offline_body(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_alert_server_title.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Alert_Server_TitleInputs */
var ja_ws_alert_server_title = () => {
	return `サーバとの接続が切れました`;
};
var en_ws_alert_server_title = () => {
	return `Server connection lost`;
};
/**
* | output |
* | --- |
* | "Server connection lost" |
*
* @param {Ws_Alert_Server_TitleInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_alert_server_title = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_alert_server_title(inputs);
	return en_ws_alert_server_title(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_alert_server_body.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Alert_Server_BodyInputs */
var ja_ws_alert_server_body = () => {
	return `端末のネットワークは正常です。 サーバ側で障害の可能性があります。 数分待っても解消しない場合は店舗にお声がけください。`;
};
var en_ws_alert_server_body = () => {
	return `Your device's network looks fine — the server may be experiencing an outage. If this does not resolve within a few minutes, please speak to staff.`;
};
/**
* | output |
* | --- |
* | "Your device's network looks fine — the server may be experiencing an outage. If this does not resolve within a few minutes, please speak to staff." |
*
* @param {Ws_Alert_Server_BodyInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_alert_server_body = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_alert_server_body(inputs);
	return en_ws_alert_server_body(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_alert_server_body_staff.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Alert_Server_Body_StaffInputs */
var ja_ws_alert_server_body_staff = () => {
	return `端末のネットワークは正常です。 Cloudflare 側障害の可能性があります。 status.cloudflare.com で稼働状況を確認し、 復旧をお待ちください。`;
};
var en_ws_alert_server_body_staff = () => {
	return `Your device's network looks fine — Cloudflare is likely the one in trouble. Check status.cloudflare.com and wait for recovery.`;
};
/**
* | output |
* | --- |
* | "Your device's network looks fine — Cloudflare is likely the one in trouble. Check status.cloudflare.com and wait for recovery." |
*
* @param {Ws_Alert_Server_Body_StaffInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_alert_server_body_staff = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_alert_server_body_staff(inputs);
	return en_ws_alert_server_body_staff(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_alert_server_body_staff_prefix.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Alert_Server_Body_Staff_PrefixInputs */
var ja_ws_alert_server_body_staff_prefix = () => {
	return `端末のネットワークは正常です。 Cloudflare 側障害の可能性があります。 `;
};
var en_ws_alert_server_body_staff_prefix = () => {
	return `Your device's network looks fine — Cloudflare is likely the one in trouble. Check `;
};
/**
* | output |
* | --- |
* | "Your device's network looks fine — Cloudflare is likely the one in trouble. Check" |
*
* @param {Ws_Alert_Server_Body_Staff_PrefixInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_alert_server_body_staff_prefix = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_alert_server_body_staff_prefix(inputs);
	return en_ws_alert_server_body_staff_prefix(inputs);
});
//#endregion
//#region src/paraglide/messages/ws_alert_server_body_staff_suffix.js
/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */
/** @typedef {{}} Ws_Alert_Server_Body_Staff_SuffixInputs */
var ja_ws_alert_server_body_staff_suffix = () => {
	return ` で稼働状況を確認し、 復旧をお待ちください。`;
};
var en_ws_alert_server_body_staff_suffix = () => {
	return ` and wait for recovery.`;
};
/**
* | output |
* | --- |
* | "and wait for recovery." |
*
* @param {Ws_Alert_Server_Body_Staff_SuffixInputs} inputs
* @param {{ locale?: "ja" | "en" }} options
* @returns {LocalizedString}
*/
var ws_alert_server_body_staff_suffix = ((inputs = {}, options = {}) => {
	if ((options.locale ?? getLocale()) === "ja") return ja_ws_alert_server_body_staff_suffix(inputs);
	return en_ws_alert_server_body_staff_suffix(inputs);
});
//#endregion
//#region src/paraglide/messages/_index.js
var _index_exports = /* @__PURE__ */ __exportAll({
	confirm_cancel_body: () => confirm_cancel_body,
	confirm_reschedule_body: () => confirm_reschedule_body,
	empty_byHandle404: () => empty_byhandle4041,
	empty_calling: () => empty_calling,
	empty_serving: () => empty_serving,
	empty_slotPicker: () => empty_slotpicker1,
	empty_terminal: () => empty_terminal,
	empty_waiting: () => empty_waiting,
	error_AggregateNotFound: () => error_aggregatenotfound3,
	error_AlreadyCancelled: () => error_alreadycancelled2,
	error_AlreadyCompleted: () => error_alreadycompleted2,
	error_AlreadyNoShow: () => error_alreadynoshow3,
	error_AppointmentRequiredForReservationLane: () => error_appointmentrequiredforreservationlane5,
	error_CheckInTooEarly: () => error_checkintooearly4,
	error_Concurrency: () => error_concurrency1,
	error_InsufficientCapability: () => error_insufficientcapability2,
	error_InvalidBody: () => error_invalidbody2,
	error_InvalidBusinessTimeZone: () => error_invalidbusinesstimezone4,
	error_InvalidEntityId: () => error_invalidentityid3,
	error_InvalidEnvelope: () => error_invalidenvelope2,
	error_InvalidFreeText: () => error_invalidfreetext3,
	error_InvalidLane: () => error_invalidlane2,
	error_InvalidNameKana: () => error_invalidnamekana3,
	error_InvalidPayload: () => error_invalidpayload2,
	error_InvalidPhoneLast4: () => error_invalidphonelast43,
	error_InvalidStateTransition: () => error_invalidstatetransition3,
	error_LaneMismatch: () => error_lanemismatch2,
	error_MissingStaffCapability: () => error_missingstaffcapability3,
	error_NetworkError: () => error_networkerror2,
	error_PhoneMismatch: () => error_phonemismatch2,
	error_QueueEmpty: () => error_queueempty2,
	error_RateLimited: () => error_ratelimited2,
	error_SlotFull: () => error_slotfull2,
	error_SlotInPast: () => error_slotinpast3,
	error_Storage: () => error_storage1,
	error_TicketNotFound: () => error_ticketnotfound3,
	error_unknown: () => error_unknown,
	help_notifyPermission: () => help_notifypermission1,
	help_recoverHandle: () => help_recoverhandle1,
	help_reschedule: () => help_reschedule,
	help_slotPicker: () => help_slotpicker1,
	lane_priority: () => lane_priority,
	lane_reservation: () => lane_reservation,
	lane_walkIn: () => lane_walkin1,
	loading_reschedule: () => loading_reschedule,
	loading_revalidate: () => loading_revalidate,
	loading_slots: () => loading_slots,
	loading_ticket: () => loading_ticket,
	notify_permission_help: () => notify_permission_help,
	notify_permission_question: () => notify_permission_question,
	numeral_label: () => numeral_label,
	reservation_modify_help: () => reservation_modify_help,
	state_Called: () => state_called1,
	state_Cancelled: () => state_cancelled1,
	state_NoShow: () => state_noshow2,
	state_Served: () => state_served1,
	state_Waiting: () => state_waiting1,
	ws_alert_offline_body: () => ws_alert_offline_body,
	ws_alert_offline_title: () => ws_alert_offline_title,
	ws_alert_server_body: () => ws_alert_server_body,
	ws_alert_server_body_staff: () => ws_alert_server_body_staff,
	ws_alert_server_body_staff_prefix: () => ws_alert_server_body_staff_prefix,
	ws_alert_server_body_staff_suffix: () => ws_alert_server_body_staff_suffix,
	ws_alert_server_title: () => ws_alert_server_title,
	ws_status_closed: () => ws_status_closed,
	ws_status_connecting: () => ws_status_connecting,
	ws_status_label: () => ws_status_label,
	ws_status_open: () => ws_status_open,
	ws_status_reconnecting: () => ws_status_reconnecting
});
//#endregion
//#region src/lib/messages.ts
/**
* Centralised message lookup that wraps the paraglide-generated
* `m.<key>()` functions. Routes call these helpers instead of
* pattern-matching error tags inline so:
*
*   1. Adding a new error tag in `packages/core` only requires
*      adding the `error_<Tag>` key to `messages/{ja,en}.json` —
*      nothing in the route layer changes.
*   2. Unknown tags fall back to `error_unknown` in **one** place,
*      not in every page's `messageOf` switch (Stage 13 collapses
*      three duplicate switches into this single registry).
*   3. The lookup is testable as a pure function without a DOM.
*
* The catalogue source of truth lives in `apps/web/messages/{ja,en}.json`;
* `apps/web/test/i18n/paraglide-keys.test.ts` pins parity + every
* registry tag's presence.
*/
var catalogue = /* @__PURE__ */ __exportAll({
	confirm_cancel_body: () => confirm_cancel_body,
	confirm_reschedule_body: () => confirm_reschedule_body,
	empty_byHandle404: () => empty_byhandle4041,
	empty_calling: () => empty_calling,
	empty_serving: () => empty_serving,
	empty_slotPicker: () => empty_slotpicker1,
	empty_terminal: () => empty_terminal,
	empty_waiting: () => empty_waiting,
	error_AggregateNotFound: () => error_aggregatenotfound3,
	error_AlreadyCancelled: () => error_alreadycancelled2,
	error_AlreadyCompleted: () => error_alreadycompleted2,
	error_AlreadyNoShow: () => error_alreadynoshow3,
	error_AppointmentRequiredForReservationLane: () => error_appointmentrequiredforreservationlane5,
	error_CheckInTooEarly: () => error_checkintooearly4,
	error_Concurrency: () => error_concurrency1,
	error_InsufficientCapability: () => error_insufficientcapability2,
	error_InvalidBody: () => error_invalidbody2,
	error_InvalidBusinessTimeZone: () => error_invalidbusinesstimezone4,
	error_InvalidEntityId: () => error_invalidentityid3,
	error_InvalidEnvelope: () => error_invalidenvelope2,
	error_InvalidFreeText: () => error_invalidfreetext3,
	error_InvalidLane: () => error_invalidlane2,
	error_InvalidNameKana: () => error_invalidnamekana3,
	error_InvalidPayload: () => error_invalidpayload2,
	error_InvalidPhoneLast4: () => error_invalidphonelast43,
	error_InvalidStateTransition: () => error_invalidstatetransition3,
	error_LaneMismatch: () => error_lanemismatch2,
	error_MissingStaffCapability: () => error_missingstaffcapability3,
	error_NetworkError: () => error_networkerror2,
	error_PhoneMismatch: () => error_phonemismatch2,
	error_QueueEmpty: () => error_queueempty2,
	error_RateLimited: () => error_ratelimited2,
	error_SlotFull: () => error_slotfull2,
	error_SlotInPast: () => error_slotinpast3,
	error_Storage: () => error_storage1,
	error_TicketNotFound: () => error_ticketnotfound3,
	error_unknown: () => error_unknown,
	help_notifyPermission: () => help_notifypermission1,
	help_recoverHandle: () => help_recoverhandle1,
	help_reschedule: () => help_reschedule,
	help_slotPicker: () => help_slotpicker1,
	lane_priority: () => lane_priority,
	lane_reservation: () => lane_reservation,
	lane_walkIn: () => lane_walkin1,
	loading_reschedule: () => loading_reschedule,
	loading_revalidate: () => loading_revalidate,
	loading_slots: () => loading_slots,
	loading_ticket: () => loading_ticket,
	m: () => _index_exports,
	notify_permission_help: () => notify_permission_help,
	notify_permission_question: () => notify_permission_question,
	numeral_label: () => numeral_label,
	reservation_modify_help: () => reservation_modify_help,
	state_Called: () => state_called1,
	state_Cancelled: () => state_cancelled1,
	state_NoShow: () => state_noshow2,
	state_Served: () => state_served1,
	state_Waiting: () => state_waiting1,
	ws_alert_offline_body: () => ws_alert_offline_body,
	ws_alert_offline_title: () => ws_alert_offline_title,
	ws_alert_server_body: () => ws_alert_server_body,
	ws_alert_server_body_staff: () => ws_alert_server_body_staff,
	ws_alert_server_body_staff_prefix: () => ws_alert_server_body_staff_prefix,
	ws_alert_server_body_staff_suffix: () => ws_alert_server_body_staff_suffix,
	ws_alert_server_title: () => ws_alert_server_title,
	ws_status_closed: () => ws_status_closed,
	ws_status_connecting: () => ws_status_connecting,
	ws_status_label: () => ws_status_label,
	ws_status_open: () => ws_status_open,
	ws_status_reconnecting: () => ws_status_reconnecting
});
/**
* Look up the friendly copy for an error `_tag`. Unknown tags fall
* back to `error_unknown` so the UI is never blank — the customer
* still sees a coherent message and the trace id (rendered alongside)
* pivots to the structured-log row for diagnosis.
*/
var errorMessage = (tag) => {
	const fn = catalogue[`error_${tag}`];
	if (fn !== void 0) return fn();
	return error_unknown();
};
var emptyState = (ctx) => {
	switch (ctx) {
		case "calling": return empty_calling();
		case "serving": return empty_serving();
		case "waiting": return empty_waiting();
		case "terminal": return empty_terminal();
		case "byHandle404": return empty_byhandle4041();
		case "slotPicker": return empty_slotpicker1();
	}
};
var loadingState = (ctx) => {
	switch (ctx) {
		case "ticket": return loading_ticket();
		case "revalidate": return loading_revalidate();
		case "reschedule": return loading_reschedule();
		case "slots": return loading_slots();
	}
};
var helpText = (ctx) => {
	switch (ctx) {
		case "reschedule": return help_reschedule();
		case "recoverHandle": return help_recoverhandle1();
		case "notifyPermission": return help_notifypermission1();
		case "slotPicker": return help_slotpicker1();
	}
};
//#endregion
//#region src/lib/queueFeedMachine.ts
/** Map the legacy `wsStatus` string into a typed machine state. */
var fromLegacy = (legacy) => {
	switch (legacy) {
		case void 0:
		case "connecting": return {
			tag: "connecting",
			attempt: 0
		};
		case "open": return {
			tag: "open",
			openedAt: Date.now()
		};
		case "reconnecting": return {
			tag: "reconnecting",
			attempt: 1,
			retryAt: Date.now() + 1e3
		};
		case "closed": return {
			tag: "closed",
			reason: "client-done"
		};
	}
};
//#endregion
//#region src/lib/wsStatus.ts
var wsStatus = writable(null);
/** Bridge for callers still passing the legacy string union. */
var writeLegacyStatus = (legacy) => {
	if (legacy === null || legacy === "none") {
		wsStatus.set(null);
		return;
	}
	wsStatus.set(fromLegacy(legacy));
};
//#endregion
export { confirm_cancel_body as C, state_called1 as D, state_served1 as E, state_waiting1 as O, confirm_reschedule_body as S, state_noshow2 as T, ws_status_open as _, helpText as a, notify_permission_question as b, ws_alert_server_body_staff_prefix as c, ws_alert_offline_body as d, ws_alert_offline_title as f, ws_status_connecting as g, ws_status_reconnecting as h, errorMessage as i, ws_alert_server_body as l, ws_status_closed as m, wsStatus as n, loadingState as o, numeral_label as p, emptyState as r, ws_alert_server_body_staff_suffix as s, writeLegacyStatus as t, ws_alert_server_title as u, ws_status_label as v, state_cancelled1 as w, reservation_modify_help as x, notify_permission_help as y };
