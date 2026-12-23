// @ts-check
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  chapters: [
    {
      type: 'category',
      label: '全面掌握',
      collapsed: false,
      items: [
        'guide/title-and-translations',
        'guide/structure',
        'guide/concepts',
        'guide/commentaries',
      ],
    },
    {
      type: 'category',
      label: '三十二分',
      collapsed: false,
      items: Array.from({length: 32}, (_, i) =>
        `chapters/${String(i + 1).padStart(2, '0')}`),
    },
  ],
};

export default sidebars;
