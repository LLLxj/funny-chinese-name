import { getRandomElement } from '../data/vocabulary';
import { VocabularyData } from '../types';

/**
 * 生成沙雕自黑类型的昵称
 */
export function generateSelfMockeryName(vocab: VocabularyData): string {
  return getRandomElement(vocab.selfMockery);
}

/**
 * 批量生成沙雕自黑类型昵称
 */
export function generateSelfMockeryNames(vocab: VocabularyData, count: number): string[] {
  const mockery = [...vocab.selfMockery];
  const result: string[] = [];

  // 如果请求数量超过现有数据，进行重复采样
  while (result.length < count) {
    if (mockery.length === 0) {
      mockery.push(...vocab.selfMockery);
    }
    const index = Math.floor(Math.random() * mockery.length);
    result.push(mockery.splice(index, 1)[0]);
  }

  return result.slice(0, count);
}
