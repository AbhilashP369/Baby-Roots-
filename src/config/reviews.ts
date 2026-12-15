export interface ReviewItem {
  id: string;
  parentName: string;
  branch: 'Talap, Kannur' | 'Onden Paramp';
  quote: string;
  /** Optional path to a review screenshot in public/reviews/ */
  image?: string;
}

/**
 * Set to false to hide the Parent Reviews section.
 */
export const showReviews = true;

export const REVIEW_ITEMS: ReviewItem[] = [
  {
    id: 'review-01',
    parentName: '[PLACEHOLDER: Parent name 1]',
    branch: 'Talap, Kannur',
    quote: '[PLACEHOLDER: Add parent review text or screenshot here]',
  },
  {
    id: 'review-02',
    parentName: '[PLACEHOLDER: Parent name 2]',
    branch: 'Onden Paramp',
    quote: '[PLACEHOLDER: Add parent review text or screenshot here]',
  },
  {
    id: 'review-03',
    parentName: '[PLACEHOLDER: Parent name 3]',
    branch: 'Talap, Kannur',
    quote: '[PLACEHOLDER: Add parent review text or screenshot here]',
  },
];
