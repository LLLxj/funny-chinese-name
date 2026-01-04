import { getRandomElement } from '../data/vocabulary';
import { VocabularyData } from '../types';

/**
 * 生成形容词 + 名词类型的昵称
 */
export function generateAdjectiveName(vocab: VocabularyData): string {
  const adjectives = vocab.adjectives;
  const allNouns = [
    ...vocab.nouns.animals,
    ...vocab.nouns.foods,
    ...vocab.nouns.objects
  ];

  const adjective = getRandomElement(adjectives);
  const noun = getRandomElement(allNouns);

  // 随机决定顺序：形容词+名词 或 名词+形容词
  const order = Math.random() > 0.5 ? 'adj-noun' : 'noun-adj';

  if (order === 'adj-noun') {
    return `${adjective}${noun}`;
  } else {
    return `${noun}${adjective}`;
  }
}

/**
 * 批量生成形容词类型昵称
 */
export function generateAdjectiveNames(vocab: VocabularyData, count: number): string[] {
  const names: Set<string> = new Set();
  const maxAttempts = count * 3;
  let attempts = 0;

  while (names.size < count && attempts < maxAttempts) {
    names.add(generateAdjectiveName(vocab));
    attempts++;
  }

  return Array.from(names);
}
