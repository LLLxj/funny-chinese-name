import { generateAdjectiveName, generateAdjectiveNames } from './adjective';
import { VocabularyData } from '../types';

describe('adjective generator', () => {
  let mockVocab: VocabularyData;

  beforeEach(() => {
    mockVocab = {
      adjectives: ['咸鱼', '沙雕', '秃头'],
      nouns: {
        animals: ['狗', '猫', '猪'],
        foods: ['奶茶', '火锅'],
        objects: ['键盘', '鼠标']
      },
      puns: [],
      celebrityTwists: [],
      selfMockery: [],
      suffixes: []
    };
  });

  describe('generateAdjectiveName', () => {
    it('应该生成形容词+名词组合', () => {
      const name = generateAdjectiveName(mockVocab);
      expect(name).toBeTruthy();
      expect(typeof name).toBe('string');
      expect(name.length).toBeGreaterThan(0);
    });

    it('应该包含词汇库中的形容词', () => {
      for (let i = 0; i < 20; i++) {
        const name = generateAdjectiveName(mockVocab);
        const hasAdjective = mockVocab.adjectives.some(adj => name.includes(adj));
        expect(hasAdjective).toBe(true);
      }
    });

    it('应该包含词汇库中的名词', () => {
      for (let i = 0; i < 20; i++) {
        const name = generateAdjectiveName(mockVocab);
        const allNouns = [
          ...mockVocab.nouns.animals,
          ...mockVocab.nouns.foods,
          ...mockVocab.nouns.objects
        ];
        const hasNoun = allNouns.some(noun => name.includes(noun));
        expect(hasNoun).toBe(true);
      }
    });

    it('应该能够生成形容词+名词顺序', () => {
      // 多次生成，应该至少有一次是形容词在前
      let foundAdjFirst = false;
      for (let i = 0; i < 50; i++) {
        const name = generateAdjectiveName(mockVocab);
        const adj = mockVocab.adjectives.find(a => name.includes(a));
        if (adj && name.startsWith(adj)) {
          foundAdjFirst = true;
          break;
        }
      }
      expect(foundAdjFirst).toBe(true);
    });

    it('应该能够生成名词+形容词顺序', () => {
      // 多次生成，应该至少有一次是名词在前
      let foundNounFirst = false;
      for (let i = 0; i < 50; i++) {
        const name = generateAdjectiveName(mockVocab);
        const allNouns = [
          ...mockVocab.nouns.animals,
          ...mockVocab.nouns.foods,
          ...mockVocab.nouns.objects
        ];
        const noun = allNouns.find(n => name.includes(n));
        if (noun && name.startsWith(noun)) {
          foundNounFirst = true;
          break;
        }
      }
      expect(foundNounFirst).toBe(true);
    });

    it('应该处理空词汇库', () => {
      const emptyVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      const name = generateAdjectiveName(emptyVocab);
      // 空库会返回 undefinedundefined
      expect(name).toBe('undefinedundefined');
    });

    it('应该处理只有形容词没有名词的情况', () => {
      const vocabOnlyAdjectives: VocabularyData = {
        adjectives: ['咸鱼'],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      const name = generateAdjectiveName(vocabOnlyAdjectives);
      // 顺序是随机的，可能是 "咸鱼undefined" 或 "undefined咸鱼"
      expect(name === '咸鱼undefined' || name === 'undefined咸鱼').toBe(true);
    });
  });

  describe('generateAdjectiveNames', () => {
    it('应该生成指定数量的昵称', () => {
      const names = generateAdjectiveNames(mockVocab, 5);
      expect(names).toHaveLength(5);
    });

    it('生成的昵称不应该有重复（在词汇足够的情况下）', () => {
      const names = generateAdjectiveNames(mockVocab, 10);
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBe(10);
    });

    it('请求数量为0应该返回空数组', () => {
      const names = generateAdjectiveNames(mockVocab, 0);
      expect(names).toHaveLength(0);
    });

    it('请求数量为负数应该返回空数组', () => {
      const names = generateAdjectiveNames(mockVocab, -5);
      expect(names).toHaveLength(0);
    });

    it('当请求超过可能的组合时应该尽力生成', () => {
      const smallVocab: VocabularyData = {
        adjectives: ['咸鱼'],
        nouns: { animals: ['狗'], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      // 只有 2 种组合（咸鱼狗, 狗咸鱼）
      const names = generateAdjectiveNames(smallVocab, 10);
      expect(names.length).toBeGreaterThan(0);
      expect(names.length).toBeLessThanOrEqual(2);
    });

    it('生成的所有昵称都应该有效', () => {
      const names = generateAdjectiveNames(mockVocab, 20);
      names.forEach(name => {
        expect(name).toBeTruthy();
        expect(typeof name).toBe('string');
        expect(name.length).toBeGreaterThan(0);
      });
    });
  });
});
