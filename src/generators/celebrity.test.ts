import { generateCelebrityName, generateCelebrityNames } from './celebrity';
import { VocabularyData } from '../types';

describe('celebrity generator', () => {
  let mockVocab: VocabularyData;

  beforeEach(() => {
    mockVocab = {
      adjectives: [],
      nouns: { animals: [], foods: [], objects: [] },
      puns: [],
      celebrityTwists: ['诸葛亮晶晶', '唐僧洗头用飘柔', '孙悟空火眼金睛', '猪八戒背媳妇'],
      selfMockery: [],
      suffixes: []
    };
  });

  describe('generateCelebrityName', () => {
    it('应该从名人梗库中随机选择', () => {
      const name = generateCelebrityName(mockVocab);
      expect(mockVocab.celebrityTwists).toContain(name);
    });

    it('每次生成的结果应该是有效的字符串', () => {
      const name = generateCelebrityName(mockVocab);
      expect(name).toBeTruthy();
      expect(typeof name).toBe('string');
      expect(name.length).toBeGreaterThan(0);
    });

    it('应该处理空的名人梗库', () => {
      const emptyVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      const name = generateCelebrityName(emptyVocab);
      expect(name).toBeUndefined();
    });

    it('多次生成应该覆盖所有选项（概率性）', () => {
      const names = new Set<string>();
      for (let i = 0; i < 100; i++) {
        names.add(generateCelebrityName(mockVocab));
      }
      expect(names.size).toBeGreaterThanOrEqual(3);
    });
  });

  describe('generateCelebrityNames', () => {
    it('应该生成指定数量的昵称', () => {
      const names = generateCelebrityNames(mockVocab, 3);
      expect(names).toHaveLength(3);
    });

    it('生成的昵称应该来自名人梗库', () => {
      const names = generateCelebrityNames(mockVocab, 4);
      names.forEach(name => {
        expect(mockVocab.celebrityTwists).toContain(name);
      });
    });

    it('在数量不超过库大小时不应该重复', () => {
      const names = generateCelebrityNames(mockVocab, 4);
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBe(4);
    });

    it('请求数量为0应该返回空数组', () => {
      const names = generateCelebrityNames(mockVocab, 0);
      expect(names).toHaveLength(0);
    });

    it('请求数量为负数应该返回空数组', () => {
      const names = generateCelebrityNames(mockVocab, -5);
      expect(names).toHaveLength(0);
    });

    it('请求数量超过库大小时应该重复使用', () => {
      const names = generateCelebrityNames(mockVocab, 10);
      expect(names).toHaveLength(10);
      names.forEach(name => {
        expect(mockVocab.celebrityTwists).toContain(name);
      });
    });

    it('应该处理空的名人梗库', () => {
      const emptyVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      const names = generateCelebrityNames(emptyVocab, 5);
      // 当库为空时，会生成 undefined 数组
      expect(names).toHaveLength(5);
      expect(names.every(n => n === undefined)).toBe(true);
    });

    it('只有单个名人梗时应该重复返回', () => {
      const singleVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: ['诸葛亮晶晶'],
        selfMockery: [],
        suffixes: []
      };
      const names = generateCelebrityNames(singleVocab, 5);
      expect(names).toHaveLength(5);
      expect(names.every(n => n === '诸葛亮晶晶')).toBe(true);
    });
  });
});
