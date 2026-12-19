export interface ReviewItem {
  id: string;
  parentName: string;
  source: 'Google Review' | 'Instagram';
  stars?: number;
  image: string;
  alt: string;
}

/**
 * Set to false to hide the Parent Reviews section.
 */
export const showReviews = true;

export const REVIEW_ITEMS: ReviewItem[] = [
  {
    id: 'review-01',
    parentName: 'JEMNA PP',
    source: 'Google Review',
    stars: 5,
    image: '/reviews/review-01.jpg',
    alt: '5-star Google review from JEMNA PP praising friendly teachers and habit building at Baby Roots',
  },
  {
    id: 'review-02',
    parentName: 'Rajilal PR',
    source: 'Google Review',
    stars: 5,
    image: '/reviews/review-02.jpg',
    alt: '5-star Google review from Rajilal PR recommending Baby Roots as a safe, caring daycare and KG school in Kannur',
  },
  {
    id: 'review-03',
    parentName: 'Juneetta Sugathan',
    source: 'Google Review',
    stars: 5,
    image: '/reviews/review-03.jpg',
    alt: '5-star Google review from Juneetta Sugathan highlighting one-to-one care and homely atmosphere at Baby Roots',
  },
  {
    id: 'review-04',
    parentName: 'navya_byju',
    source: 'Instagram',
    image: '/reviews/review-04.jpg',
    alt: 'Instagram comment from navya_byju praising the ambience and amazing teachers at Baby Roots',
  },
  {
    id: 'review-05',
    parentName: 'dr_shahana_majeed',
    source: 'Instagram',
    image: '/reviews/review-05.jpg',
    alt: 'Instagram review from dr_shahana_majeed sharing her positive 3-year daycare experience at Baby Roots',
  },
  {
    id: 'review-06',
    parentName: 'siddi_vlogs',
    source: 'Instagram',
    image: '/reviews/review-06.jpg',
    alt: 'Instagram comment from siddi_vlogs praising the teachers, principal, and care at Baby Roots',
  },
];
