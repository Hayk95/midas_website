/** Must match backend `quote_progress_stage` ENUM order. */
export const QUOTE_PROGRESS_STAGES = [
  'received',
  'queued',
  'connecting',
  'in_review',
  'preparing_price',
  'awaiting_price',
];

export function quoteProgressStageIndex(stage) {
  const s = stage && String(stage);
  const i = QUOTE_PROGRESS_STAGES.indexOf(s);
  return i >= 0 ? i : 0;
}
