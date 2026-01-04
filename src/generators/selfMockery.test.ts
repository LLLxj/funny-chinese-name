import { generateSelfMockeryName, generateSelfMockeryNames } from './selfMockery';
import { VocabularyData } from '../types';

describe('selfMockery generator', () => {
  let mockVocab: VocabularyData;

  beforeEach(() => {
    mockVocab = {
      adjectives: [],
      nouns: { animals: [], foods: [], objects: [] },
      puns: [],
      celebrityTwists: [],
      selfMockery: ['秃头少女', '单身狗子', '社畜本畜', '熬夜冠军', '减肥失败'],
      suffixes: []
    };
  });

  describe('generateSelfMockeryName', () => {
    it('应该从自黑梗库中随机选择', () => {
      const name = generateSelfMockeryName(mockVocab);
      expect(mockVocab.selfMockery).toContain(name);
    });

    it('每次生成的结果应该是有效的字符串', () => {
      const name = generateSelfMockeryName(mockVocab);
      expect(name).toBeTruthy();
      expect(typeof name).toBe('string');
      expect(name.length).toBeGreaterThan(0);
    });

    it('应该处理空的自黑梗库', () => {
      const emptyVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      const name = generateSelfMockeryName(emptyVocab);
      expect(name).toBeUndefined();
    });

    it('多次生成应该覆盖所有选项（概率性）', () => {
      const names = new Set<string>();
      for (let i = 0; i < 100; i++) {
        names.add(generateSelfMockeryName(mockVocab));
      }
      expect(names.size).toBeGreaterThanOrEqual(3);
    });
  });

  describe('generateSelfMockeryNames', () => {
    it('应该生成指定数量的昵称', () => {
      const names = generateSelfMockeryNames(mockVocab, 3);
      expect(names).toHaveLength(3);
    });

    it('生成的昵称应该来自自黑梗库', () => {
      const names = generateSelfMockeryNames(mockVocab, 5);
      names.forEach(name => {
        expect(mockVocab.selfMockery).toContain(name);
      });
    });

    it('在数量不超过库大小时不应该重复', () => {
      const names = generateSelfMockeryNames(mockVocab, 5);
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBe(5);
    });

    it('请求数量为0应该返回空数组', () => {
      const names = generateSelfMockeryNames(mockVocab, 0);
      expect(names).toHaveLength(0);
    });

    it('请求数量为负数应该返回空数组', () => {
      const names = generateSelfMockeryNames(mockVocab, -5);
      expect(names).toHaveLength(0);
    });

    it('请求数量超过库大小时应该重复使用', () => {
      const names = generateSelfMockeryNames(mockVocab, 10);
      expect(names).toHaveLength(10);
      names.forEach(name => {
        expect(mockVocab.selfMockery).toContain(name);
      });
    });

    it('应该处理空的自黑梗库', () => {
      const emptyVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      const names = generateSelfMockeryNames(emptyVocab, 5);
      // 当库为空时，会生成 undefined 数组
      expect(names).toHaveLength(5);
      expect(names.every(n => n === undefined)).toBe(true);
    });

    it('只有单个自黑梗时应该重复返回', () => {
      const singleVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: ['秃头少女'],
        suffixes: []
      };
      const names = generateSelfMockeryNames(singleVocab, 5);
      expect(names).toHaveLength(5);
      expect(names.every(n => n === '秃头少女')).toBe(true);
    });
  });
});
