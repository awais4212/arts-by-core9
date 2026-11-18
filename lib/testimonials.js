// Review screenshots in public/images/testimonials (t1.png ... t8.png).
// To add more, put t9.png in that folder and change COUNT to 9.
const COUNT = 8;

export const REVIEWS = Array.from({ length: COUNT }, (_, i) => ({
  src: `/images/testimonials/t${i + 1}.png`,
  alt: `Client review ${i + 1}`,
}));