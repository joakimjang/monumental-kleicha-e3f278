// Shared selection state between the Booking screen (where items are
// toggled) and the Payment screen (which needs to know what was actually
// selected, not just each item's default).
import { intake } from './intake';
import { trip } from './trip';

export const ITINERARY_CATEGORY = '추천 일정';

export const cartItems = [
  ...trip.itineraryOptions.map((opt) => ({
    category: ITINERARY_CATEGORY,
    icon: '🗺',
    name: opt.title,
    detail: opt.blurb,
    price: opt.price,
    selected: opt.id === intake.chosenItineraryId,
  })),
  ...trip.products,
];

export let cartSelected: boolean[] = cartItems.map((p) => p.selected);

export function setCartSelected(next: boolean[]) {
  cartSelected = next;
}
