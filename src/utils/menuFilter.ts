import type { Dish, DishCategory, DietaryType, SpiceLevel } from '../data/menu';

export type PriceBand = 'all' | 'under-400' | '400-600' | 'over-600';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
export type DietaryFilter = 'all' | DietaryType;

export interface MenuFilterState {
  categories: DishCategory[];
  spices: SpiceLevel[];
  dietary: DietaryFilter;
  priceBand: PriceBand;
  sort: SortOption;
  search: string;
}

export const DEFAULT_MENU_FILTERS: MenuFilterState = {
  categories: [],
  spices: [],
  dietary: 'all',
  priceBand: 'all',
  sort: 'featured',
  search: '',
};

export function matchesPriceBand(price: number, band: PriceBand): boolean {
  switch (band) {
    case 'under-400':
      return price < 400;
    case '400-600':
      return price >= 400 && price <= 600;
    case 'over-600':
      return price > 600;
    case 'all':
    default:
      return true;
  }
}

export function countActiveFilters(state: MenuFilterState): number {
  let count = 0;
  count += state.categories.length;
  count += state.spices.length;
  if (state.dietary !== 'all') count += 1;
  if (state.priceBand !== 'all') count += 1;
  if (state.sort !== 'featured') count += 1;
  if (state.search.trim().length > 0) count += 1;
  return count;
}

export function filterAndSortDishes(dishes: Dish[], state: MenuFilterState): Dish[] {
  const query = state.search.trim().toLowerCase();

  const filtered = dishes.filter((dish) => {
    if (state.categories.length > 0 && !state.categories.includes(dish.category)) {
      return false;
    }
    if (state.spices.length > 0 && !state.spices.includes(dish.spice)) {
      return false;
    }
    if (state.dietary !== 'all' && dish.dietary !== state.dietary) {
      return false;
    }
    if (!matchesPriceBand(dish.price, state.priceBand)) {
      return false;
    }
    if (query.length > 0) {
      const haystack = `${dish.name} ${dish.description} ${dish.category} ${dish.spice}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  switch (state.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(Boolean(b.signature)) - Number(Boolean(a.signature)));
      break;
  }

  return sorted;
}

export function formatRupees(amount: number, currency: string = '₹'): string {
  return `${currency}${amount.toLocaleString('en-IN')}`;
}
