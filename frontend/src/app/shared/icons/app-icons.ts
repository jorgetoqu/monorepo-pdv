/** Nombres semánticos → clase PrimeIcons (`pi pi-*`). */
export const APP_ICONS = {
  menu: 'bars',
  eye: 'eye',
  edit: 'pencil',
  plus: 'plus',
  box: 'box',
  tag: 'tags',
  alert: 'exclamation-triangle',
  dollar: 'dollar',
  check: 'check-circle',
  cart: 'shopping-cart',
  cartPlus: 'plus-circle',
  list: 'list',
  chart: 'chart-bar',
  shield: 'shield',
  users: 'users',
  truck: 'truck',
  receipt: 'file',
  arrows: 'arrow-right-arrow-left',
  chevron: 'chevron-down',
  logout: 'sign-out',
  search: 'search',
  filter: 'filter',
  trash: 'trash',
  times: 'times',
  info: 'info-circle',
  help: 'question-circle',
  home: 'home',
  refresh: 'refresh',
  empty: 'inbox',
} as const;

export type AppIconName = keyof typeof APP_ICONS;

export function primeIconClass(name: AppIconName): string {
  return `pi pi-${APP_ICONS[name]}`;
}
