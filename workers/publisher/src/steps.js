// 步驟回傳值。每個步驟只做一兩個對外呼叫，然後回傳下面其中一種，由 publisher.js 存檔並排下一步。

const SEC = 1000;

/** 前進到下一步。 */
export const go = (step, delaySec = 0) => ({
  do: 'go',
  step,
  delay: delaySec * SEC,
});
/** 留在同一步，晚點再試。次數用完由 publisher.js 照「可能發了沒」決定停在哪裡。 */
export const wait = (message, delaySec) => ({
  do: 'wait',
  message,
  delay: delaySec === undefined ? undefined : delaySec * SEC,
});
/** 到此為止。主貼確定沒發＝failed；可能發了＝needs_check；自回覆階段＝reply_failed。 */
export const stop = (message) => ({ do: 'stop', message });
/** 主貼確定發出去了。id 拿不到時給 null。 */
export const posted = (id, { url = null, warning = null } = {}) => ({
  do: 'posted',
  id,
  url,
  warning,
});
export const done = () => ({ do: 'done' });
