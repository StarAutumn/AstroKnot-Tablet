// ============================================================
//  节点名称样式：长按菜单「名称属性」设置项的共享绘制辅助
//  数据存于 node.nameStyle = { font, bold, underline }（随树 JSON 持久化）
//  作用范围：2D 节点名文字（2DView/render/node-renderers.js）、
//  3D 名字胶囊纹理（VisualComponents/nodes/label-canvas.js）、
//  2D 名称宽度测量（2DView/shared.js getNodeWidth）
// ============================================================

// 勾选「字体」后使用的衬线字体栈（与默认 system-ui 形成可辨识的区分）
const SERIF_STACK = 'Georgia, "Times New Roman", "Songti SC", SimSun, serif';
const SANS_STACK = 'system-ui, sans-serif';

// 读取节点名称样式（未设置时返回全关的默认对象）
export function getNameStyle(node) {
  return (node && node.nameStyle) || { font: false, bold: false, underline: false };
}

// 构造 canvas ctx.font 字符串；nodeOrStyle 可传节点对象或 nameStyle 对象
export function buildNameFont(nodeOrStyle, px, baseWeight) {
  const st = nodeOrStyle && nodeOrStyle.nameStyle ? nodeOrStyle.nameStyle : (nodeOrStyle || {});
  const weight = st.bold ? 'bold ' : (baseWeight || '');
  const family = st.font ? SERIF_STACK : SANS_STACK;
  return `${weight}${px}px ${family}`;
}

// 名称下划线（canvas 无 text-decoration，按文字实测宽度居中画线）
// cx/cy 为文字中心坐标（textBaseline=middle 布局），px 为字号
export function drawNameUnderline(ctx, text, cx, cy, px, color) {
  if (!text) return;
  const w = ctx.measureText(text).width;
  ctx.save();
  ctx.strokeStyle = color || ctx.fillStyle;
  ctx.lineWidth = Math.max(1, px / 14);
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, cy + px * 0.55);
  ctx.lineTo(cx + w / 2, cy + px * 0.55);
  ctx.stroke();
  ctx.restore();
}
