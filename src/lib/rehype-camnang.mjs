import fs from 'node:fs';
import path from 'node:path';
import { visit } from 'unist-util-visit';

const SECURITY_KEYWORDS = [
  'cảnh báo',
  'bảo mật',
  'bí mật',
  'không được gửi',
  'cấm',
  'nhạy cảm',
  'sai rất tự tin',
  'giá thành',
  'thông tin mật',
];

const SUGGESTED_IMAGE_NAMES = [
  { match: '5 nút chính', file: 'muc-2-man-hinh-chinh-gemini.png' },
  { match: 'bấm nút (+)', file: 'muc-3-nut-tai-file-gemini.png' },
  { match: 'gửi file kèm câu lệnh', file: 'muc-3-vi-du-gui-file-ket-qua.png' },
  { match: 'tính năng nâng cao', file: 'muc-4-tinh-nang-nang-cao.png' },
  { match: 'mẫu prompt trống', file: 'muc-5-vi-du-dien-prompt-trong.png' },
  { match: 'trước khi che', file: 'muc-7-so-sanh-che-thong-tin-excel.png' },
];

const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp'];

function getText(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value || '';
  if (Array.isArray(node.children)) {
    return node.children.map(getText).join('');
  }
  return '';
}

function slugifyVi(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 42);
}

function resolveImageFilename(description, counter) {
  const lower = description.toLowerCase();
  for (const item of SUGGESTED_IMAGE_NAMES) {
    if (lower.includes(item.match.toLowerCase())) {
      return item.file;
    }
  }
  const slug = slugifyVi(description) || `minh-hoa-${counter}`;
  return `anh-${slug}.png`;
}

function findExistingImage(suggestedFilename) {
  const publicAnhDir = path.join(process.cwd(), 'public', 'anh');
  if (!fs.existsSync(publicAnhDir)) return null;

  const baseName = suggestedFilename.replace(/\.[^.]+$/, '');
  for (const ext of IMAGE_EXTENSIONS) {
    const candidate = `${baseName}${ext}`;
    const fullPath = path.join(publicAnhDir, candidate);
    if (fs.existsSync(fullPath)) {
      return `/anh/${candidate}`;
    }
  }
  return null;
}

function buildHighlightedPromptNodes(rawText) {
  const nodes = [];
  const regex = /(\[[^\]]+\])/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    if (match.index > lastIndex) {
      nodes.push({ type: 'text', value: rawText.slice(lastIndex, match.index) });
    }
    nodes.push({
      type: 'element',
      tagName: 'mark',
      properties: { className: ['prompt-slot'] },
      children: [{ type: 'text', value: match[1] }],
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < rawText.length) {
    nodes.push({ type: 'text', value: rawText.slice(lastIndex) });
  }

  return nodes.length > 0 ? nodes : [{ type: 'text', value: rawText }];
}

function stripLeadingEmoji(children, emoji) {
  if (!Array.isArray(children) || children.length === 0) return children;
  const cloned = children.map((c) => ({ ...c }));
  for (let i = 0; i < cloned.length; i++) {
    const child = cloned[i];
    if (child.type === 'text' && child.value) {
      const idx = child.value.indexOf(emoji);
      if (idx !== -1) {
        child.value = child.value.slice(0, idx) + child.value.slice(idx + emoji.length);
        child.value = child.value.replace(/^\s+/, '');
        break;
      }
    } else if (child.type === 'element' && Array.isArray(child.children)) {
      const txt = getText(child);
      if (txt.trim().startsWith(emoji)) {
        child.children = stripLeadingEmoji(child.children, emoji);
        break;
      }
    }
  }
  return cloned;
}

function createCalloutNode(variant, labelText, bodyChildren) {
  return {
    type: 'element',
    tagName: 'div',
    properties: {
      className: ['callout', `callout--${variant}`],
      role: variant === 'security' ? 'alert' : 'note',
    },
    children: [
      {
        type: 'element',
        tagName: 'div',
        properties: { className: ['callout__label'] },
        children: [{ type: 'text', value: labelText }],
      },
      {
        type: 'element',
        tagName: 'div',
        properties: { className: ['callout__body'] },
        children: bodyChildren,
      },
    ],
  };
}

function classifyWarning(text) {
  const lower = text.toLowerCase();
  const isSecurity = SECURITY_KEYWORDS.some((kw) => lower.includes(kw));
  return isSecurity
    ? { variant: 'security', label: '⚠️ CẢNH BÁO BẢO MẬT' }
    : { variant: 'warn', label: '⚠️ Lưu ý' };
}

export function rehypeCamNang() {
  return (tree) => {
    let imageCounter = 0;

    // 1. Transform prompt code blocks (<pre><code>)
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || typeof index !== 'number') return;
      if (node.tagName !== 'pre') return;

      const codeEl = node.children?.find((c) => c.type === 'element' && c.tagName === 'code');
      if (!codeEl) return;

      const rawText = getText(codeEl).replace(/\n$/, '');
      const promptCard = {
        type: 'element',
        tagName: 'div',
        properties: {
          className: ['prompt-card'],
          'data-prompt-card': '',
        },
        children: [
          {
            type: 'element',
            tagName: 'div',
            properties: { className: ['prompt-card__head'] },
            children: [
              {
                type: 'element',
                tagName: 'span',
                properties: { className: ['prompt-card__badge'] },
                children: [{ type: 'text', value: 'PROMPT MẪU' }],
              },
              {
                type: 'element',
                tagName: 'button',
                properties: {
                  type: 'button',
                  className: ['prompt-card__copy'],
                  'data-copy-prompt': '',
                  'aria-label': 'Sao chép prompt mẫu vào bộ nhớ tạm',
                },
                children: [
                  {
                    type: 'element',
                    tagName: 'span',
                    properties: { className: ['prompt-card__copy-text'] },
                    children: [{ type: 'text', value: 'Sao chép' }],
                  },
                ],
              },
            ],
          },
          {
            type: 'element',
            tagName: 'pre',
            properties: { className: ['prompt-card__pre'] },
            children: [
              {
                type: 'element',
                tagName: 'code',
                properties: { className: ['prompt-card__code'] },
                children: buildHighlightedPromptNodes(rawText),
              },
            ],
          },
        ],
      };

      parent.children[index] = promptCard;
    });

    // 2. Transform blockquotes starting with emoji (grouped callouts like Security Warning)
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || typeof index !== 'number') return;
      if (node.tagName !== 'blockquote') return;

      const fullText = getText(node).trim();
      if (fullText.startsWith('⚠️')) {
        const { variant, label } = classifyWarning(fullText);
        const firstP = node.children?.find((c) => c.type === 'element' && c.tagName === 'p');
        if (firstP) {
          firstP.children = stripLeadingEmoji(firstP.children, '⚠️');
        }
        parent.children[index] = createCalloutNode(variant, label, node.children || []);
      } else if (fullText.startsWith('💡')) {
        const firstP = node.children?.find((c) => c.type === 'element' && c.tagName === 'p');
        if (firstP) {
          firstP.children = stripLeadingEmoji(firstP.children, '💡');
        }
        parent.children[index] = createCalloutNode('tip', '💡 Mẹo', node.children || []);
      }
    });

    // 3. Transform paragraphs: [CHÈN ẢNH: ...], 💡, ⚠️, ✅, ❌
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || typeof index !== 'number') return;
      if (node.tagName !== 'p') return;
      if (parent.tagName === 'li' || parent.tagName === 'blockquote' || parent.tagName === 'td') {
        return;
      }

      const rawText = getText(node).trim();

      // 3a. [CHÈN ẢNH: mô tả]
      const imgMatch = rawText.match(/^\[CHÈN ẢNH:\s*(.+?)\]$/i);
      if (imgMatch) {
        imageCounter += 1;
        const desc = imgMatch[1].trim();
        const suggestedFile = resolveImageFilename(desc, imageCounter);
        const existingSrc = findExistingImage(suggestedFile);

        if (existingSrc) {
          parent.children[index] = {
            type: 'element',
            tagName: 'figure',
            properties: { className: ['guide-figure'] },
            children: [
              {
                type: 'element',
                tagName: 'button',
                properties: {
                  type: 'button',
                  className: ['guide-figure__btn'],
                  'data-lightbox-src': existingSrc,
                  'data-lightbox-caption': desc,
                  'aria-label': `Phóng to ảnh: ${desc}`,
                },
                children: [
                  {
                    type: 'element',
                    tagName: 'img',
                    properties: {
                      src: existingSrc,
                      alt: desc,
                      loading: 'lazy',
                      decoding: 'async',
                    },
                    children: [],
                  },
                  {
                    type: 'element',
                    tagName: 'span',
                    properties: { className: ['guide-figure__zoom'] },
                    children: [{ type: 'text', value: 'Bấm để phóng to' }],
                  },
                ],
              },
              {
                type: 'element',
                tagName: 'figcaption',
                properties: { className: ['guide-figure__cap'] },
                children: [{ type: 'text', value: desc }],
              },
            ],
          };
        } else {
          parent.children[index] = {
            type: 'element',
            tagName: 'figure',
            properties: { className: ['img-placeholder'] },
            children: [
              {
                type: 'element',
                tagName: 'div',
                properties: { className: ['img-placeholder__head'] },
                children: [
                  {
                    type: 'element',
                    tagName: 'span',
                    properties: { className: ['img-placeholder__badge'] },
                    children: [{ type: 'text', value: 'ẢNH MINH HỌA (CHỜ BỔ SUNG)' }],
                  },
                ],
              },
              {
                type: 'element',
                tagName: 'p',
                properties: { className: ['img-placeholder__desc'] },
                children: [{ type: 'text', value: desc }],
              },
              {
                type: 'element',
                tagName: 'p',
                properties: { className: ['img-placeholder__hint'] },
                children: [
                  { type: 'text', value: 'Hướng dẫn thay ảnh thật: Đặt ảnh vào ' },
                  {
                    type: 'element',
                    tagName: 'code',
                    properties: {},
                    children: [{ type: 'text', value: 'public/anh/' }],
                  },
                  { type: 'text', value: ' và đổi tên thành ' },
                  {
                    type: 'element',
                    tagName: 'code',
                    properties: {},
                    children: [{ type: 'text', value: suggestedFile }],
                  },
                  { type: 'text', value: ' (hỗ trợ .png, .jpg, .webp).' },
                ],
              },
            ],
          };
        }
        return;
      }

      // 3b. Emoji callout paragraphs
      if (rawText.startsWith('💡')) {
        const cleaned = stripLeadingEmoji(node.children, '💡');
        parent.children[index] = createCalloutNode('tip', '💡 Mẹo', [
          { type: 'element', tagName: 'p', properties: {}, children: cleaned },
        ]);
        return;
      }

      if (rawText.startsWith('⚠️')) {
        const { variant, label } = classifyWarning(rawText);
        const cleaned = stripLeadingEmoji(node.children, '⚠️');
        parent.children[index] = createCalloutNode(variant, label, [
          { type: 'element', tagName: 'p', properties: {}, children: cleaned },
        ]);
        return;
      }

      if (rawText.startsWith('✅')) {
        const cleaned = stripLeadingEmoji(node.children, '✅');
        parent.children[index] = createCalloutNode('good', '✅ Nên dùng / Hỗ trợ', [
          { type: 'element', tagName: 'p', properties: {}, children: cleaned },
        ]);
        return;
      }

      if (rawText.startsWith('❌')) {
        const cleaned = stripLeadingEmoji(node.children, '❌');
        parent.children[index] = createCalloutNode('bad', '❌ Không nên / Tránh', [
          { type: 'element', tagName: 'p', properties: {}, children: cleaned },
        ]);
      }
    });

    // 4. Enhance ordered lists into connected numbered step workflows
    visit(tree, 'element', (node) => {
      if (node.tagName === 'ol') {
        const existing = Array.isArray(node.properties?.className)
          ? node.properties.className
          : [];
        node.properties = {
          ...node.properties,
          className: [...existing, 'steps-list'],
        };
      }
    });

    // 5. Enhance tables: responsive wrapper + 2-column contrast comparison mode
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || typeof index !== 'number') return;
      if (node.tagName !== 'table') return;

      const thead = node.children?.find((c) => c.type === 'element' && c.tagName === 'thead');
      const tbody = node.children?.find((c) => c.type === 'element' && c.tagName === 'tbody');

      const headerRow = thead?.children?.find((c) => c.type === 'element' && c.tagName === 'tr');
      const headerCells =
        headerRow?.children?.filter((c) => c.type === 'element' && c.tagName === 'th') || [];
      const headerLabels = headerCells.map((th) => getText(th).trim());

      const colKinds = headerLabels.map((label) => {
        if (label.includes('✅')) return 'good';
        if (label.includes('❌')) return 'bad';
        return 'neutral';
      });

      const isCompareTable =
        headerCells.length === 2 &&
        colKinds.includes('good') &&
        colKinds.includes('bad');

      headerCells.forEach((th, colIdx) => {
        if (colKinds[colIdx] !== 'neutral') {
          th.properties = {
            ...th.properties,
            'data-col-kind': colKinds[colIdx],
          };
        }
      });

      const bodyRows =
        tbody?.children?.filter((c) => c.type === 'element' && c.tagName === 'tr') || [];
      bodyRows.forEach((tr) => {
        const tds = tr.children?.filter((c) => c.type === 'element' && c.tagName === 'td') || [];
        tds.forEach((td, colIdx) => {
          td.properties = {
            ...td.properties,
            'data-label': headerLabels[colIdx] || '',
            ...(colKinds[colIdx] !== 'neutral' ? { 'data-col-kind': colKinds[colIdx] } : {}),
          };
        });
      });

      if (isCompareTable) {
        node.properties = {
          ...node.properties,
          className: ['compare-table'],
          'data-compare-table': '',
        };
      } else {
        node.properties = {
          ...node.properties,
          className: ['data-table'],
        };
      }

      const wrapChildren = [];
      if (!isCompareTable && headerCells.length >= 3) {
        wrapChildren.push({
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-scroll-hint'], 'aria-hidden': 'true' },
          children: [{ type: 'text', value: '← Vuốt ngang để xem đầy đủ các cột →' }],
        });
      }
      wrapChildren.push({
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-scroll'] },
        children: [node],
      });

      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: {
          className: [isCompareTable ? 'table-wrap table-wrap--compare' : 'table-wrap'],
        },
        children: wrapChildren,
      };
    });
  };
}
