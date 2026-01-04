import { getRandomElement } from '../data/vocabulary';
import { VocabularyData } from '../types';

/**
 * 生成谐音梗类型的昵称
 */
export function generatePunName(vocab: VocabularyData): string {
  return getRandomElement(vocab.puns);
}

/**
 * 批量生成谐音梗类型昵称
 */
export function generatePunNames(vocab: VocabularyData, count: number): string[] {
  const puns = [...vocab.puns];
  const result: string[] = [];

  // 如果请求数量超过现有数据，进行重复采样
  while (result.length < count) {
    if (puns.length === 0) {
      puns.push(...vocab.puns);
    }
    const index = Math.floor(Math.random() * puns.length);
    result.push(puns.splice(index, 1)[0]);
  }

  return result.slice(0, count);
}
