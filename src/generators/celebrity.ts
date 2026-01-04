import { getRandomElement } from '../data/vocabulary';
import { VocabularyData } from '../types';

/**
 * 生成名人/成语扭曲类型的昵称
 */
export function generateCelebrityName(vocab: VocabularyData): string {
  return getRandomElement(vocab.celebrityTwists);
}

/**
 * 批量生成名人/成语扭曲类型昵称
 */
export function generateCelebrityNames(vocab: VocabularyData, count: number): string[] {
  const twists = [...vocab.celebrityTwists];
  const result: string[] = [];

  // 如果请求数量超过现有数据，进行重复采样
  while (result.length < count) {
    if (twists.length === 0) {
      twists.push(...vocab.celebrityTwists);
    }
    const index = Math.floor(Math.random() * twists.length);
    result.push(twists.splice(index, 1)[0]);
  }

  return result.slice(0, count);
}
