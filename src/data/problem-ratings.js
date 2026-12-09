import ratings from './problem-ratings.json';

const scale = ['Easy', 'Between Easy and Medium', 'Medium', 'Between Medium and Hard', 'Hard'];
const baseStars = { Easy: 1, Medium: 3, Hard: 5 };

export function getProblemRating({ num, diff }) {
  const { stars, acceptance, level, reason } = ratings[num] ?? { stars: baseStars[diff] };
  return { stars, label: scale[stars - 1], acceptance, level, reason };
}
