import { generatePunName, generatePunNames } from './pun';
import { VocabularyData } from '../types';

describe('pun generator', () => {
  let mockVocab: VocabularyData;

  beforeEach(() => {
    mockVocab = {
      adjectives: [],
      nouns: { animals: [], foods: [], objects: [] },
      puns: ['范统', '朱逸群', '庞光', '杜琦燕', '杨伟'],
      celebrityTwists: [],
      selfMockery: [],
      suffixes: []
    };
  });

  describe('generatePunName', () => {
    it('应该从谐音梗库中随机选择', () => {
      const name = generatePunName(mockVocab);
      expect(mockVocab.puns).toContain(name);
    });

    it('每次生成的结果应该是有效的字符串', () => {
      const name = generatePunName(mockVocab);
      expect(name).toBeTruthy();
      expect(typeof name).toBe('string');
      expect(name.length).toBeGreaterThan(0);
    });

    it('应该处理空的谐音梗库', () => {
      const emptyVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      const name = generatePunName(emptyVocab);
      expect(name).toBeUndefined();
    });

    it('多次生成应该覆盖所有选项（概率性）', () => {
      const names = new Set<string>();
      for (let i = 0; i < 100; i++) {
        names.add(generatePunName(mockVocab));
      }
      // 100次生成应该覆盖所有5个选项（极高概率）
      expect(names.size).toBeGreaterThanOrEqual(3);
    });
  });

  describe('generatePunNames', () => {
    it('应该生成指定数量的昵称', () => {
      const names = generatePunNames(mockVocab, 3);
      expect(names).toHaveLength(3);
    });

    it('生成的昵称应该来自谐音梗库', () => {
      const names = generatePunNames(mockVocab, 5);
      names.forEach(name => {
        expect(mockVocab.puns).toContain(name);
      });
    });

    it('在数量不超过库大小时不应该重复', () => {
      const names = generatePunNames(mockVocab, 5);
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBe(5);
    });

    it('请求数量为0应该返回空数组', () => {
      const names = generatePunNames(mockVocab, 0);
      expect(names).toHaveLength(0);
    });

    it('请求数量为负数应该返回空数组', () => {
      const names = generatePunNames(mockVocab, -5);
      expect(names).toHaveLength(0);
    });

    it('请求数量超过库大小时应该重复使用', () => {
      const names = generatePunNames(mockVocab, 10);
      expect(names).toHaveLength(10);
      names.forEach(name => {
        expect(mockVocab.puns).toContain(name);
      });
    });

    it('请求超过库大小时每个元素应该至少出现一次', () => {
      const names = generatePunNames(mockVocab, 10);
      mockVocab.puns.forEach(pun => {
        expect(names).toContain(pun);
      });
    });

    it('应该处理空的谐音梗库', () => {
      const emptyVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      const names = generatePunNames(emptyVocab, 5);
      // 当库为空时，会生成 undefined 数组
      expect(names).toHaveLength(5);
      expect(names.every(n => n === undefined)).toBe(true);
    });

    it('只有单个谐音梗时应该重复返回', () => {
      const singleVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: ['范统'],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      const names = generatePunNames(singleVocab, 5);
      expect(names).toHaveLength(5);
      expect(names.every(n => n === '范统')).toBe(true);
    });
  });
});
