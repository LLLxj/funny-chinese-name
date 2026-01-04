import { getRandomElement } from '../data/vocabulary';
import { VocabularyData } from '../types';
import { generateAdjectiveName } from './adjective';

/**
 * 生成随机混合类型的昵称
 */
export function generateRandomName(vocab: VocabularyData): string {
  const generators = [
    () => generateAdjectiveName(vocab),
    () => getRandomElement(vocab.puns),
    () => getRandomElement(vocab.celebrityTwists),
    () => getRandomElement(vocab.selfMockery)
  ];

  const generator = getRandomElement(generators);
  return generator();
}

/**
 * 批量生成随机混合类型昵称
 */
export function generateRandomNames(vocab: VocabularyData, count: number): string[] {
  const names: Set<string> = new Set();
  const maxAttempts = count * 5;
  let attempts = 0;

  while (names.size < count && attempts < maxAttempts) {
    names.add(generateRandomName(vocab));
    attempts++;
  }

  return Array.from(names);
}
