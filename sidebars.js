// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  wikiSidebar: [
    'index',
    {
      type: 'category',
      label: 'Начало работы',
      collapsible: true,
      collapsed: true,
      items: ['profile', 'desktops'],
    },
    {
      type: 'category',
      label: 'Инструменты и данные',
      collapsible: true,
      collapsed: true,
      items: [
        'widgets/instruments',
        'widgets/binding',
        'widgets/bond-screener',
        'widgets/fixings',
      ],
    },
    {
      type: 'category',
      label: 'Графики и аналитика',
      collapsible: true,
      collapsed: true,
      items: ['widgets/bond-map', 'widgets/curves', 'widgets/chart'],
    },
    {
      type: 'category',
      label: 'Биржевые торги',
      collapsible: true,
      collapsed: true,
      items: [
        'widgets/trading-results',
        'widgets/orderbook',
        'widgets/volumes',
        'widgets/spfi',
      ],
    },
    {
      type: 'category',
      label: 'ОТС торги',
      collapsible: true,
      collapsed: true,
      items: ['widgets/ntpro', 'widgets/indicative'],
    },
    {
      type: 'category',
      label: 'Калькуляторы и ЦКИ',
      collapsible: true,
      collapsed: true,
      items: ['widgets/fx-swap', 'widgets/corporate-events', 'widgets/macro'],
    },
    {
      type: 'category',
      label: 'Сообщество',
      collapsible: true,
      collapsed: true,
      items: ['widgets/contacts', 'widgets/news', 'widgets/chat'],
    },
  ],
};

export default sidebars;
