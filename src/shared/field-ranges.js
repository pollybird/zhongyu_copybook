/**
 * 数值字段的合法范围（单一来源）
 *
 * 界面输入框的 min/max、bindNumber 的夹取区间、读取工程文件时的夹取区间都取自这里，
 * 避免出现“界面能填 100、保存时被夹到 72”这类静默降级。
 * 范围取值与原模型（PyQt6 版）保持一致，保证旧工程不被改写。
 */
export const FIELD_RANGES = {
  en: {
    font_size: [10, 50],
    letter_spacing: [-10, 20],
    position_x: [-200, 200],
    position_y: [-200, 200]
  },
  cn: {
    font_size: [8, 72],
    offset_x: [-200, 200],
    offset_y: [-200, 200]
  }
}
