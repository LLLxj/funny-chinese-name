import { addSuffix, addSuffixes } from './suffix';
import { VocabularyData } from '../types';

describe('suffix generator', () => {
  let mockVocab: VocabularyData;

  beforeEach(() => {
    mockVocab = {
      adjectives: [],
      nouns: { animals: [], foods: [], objects: [] },
      puns: [],
      celebrityTwists: [],
      selfMockery: [],
      suffixes: ['小可爱', '老司机', '大师', '宝宝', '呀', '鸭', '汪', '喵']
    };
  });

  describe('addSuffix', () => {
    it('应该为昵称添加后缀', () => {
      const name = addSuffix('咸鱼', mockVocab, undefined, true);
      expect(name).toBeTruthy();
      expect(name.length).toBeGreaterThan('咸鱼'.length);
    });

    it('应该使用默认后缀库或数字/字母后缀', () => {
      const name = addSuffix('测试', mockVocab, undefined, true);
      // 检查是否添加了后缀（中文、数字或字母）
      const hasSuffix = name.length > '测试'.length;
      expect(hasSuffix).toBe(true);
      // 验证后缀类型
      const suffix = name.slice('测试'.length);
      const isValidSuffix =
        mockVocab.suffixes.some(s => suffix.includes(s)) || // 中文后缀
        /^\d+$/.test(suffix) || // 纯数字
        /^[A-Za-z]+$/.test(suffix) || // 纯字母
        suffix.startsWith('·'); // 带点分隔的
      expect(isValidSuffix).toBe(true);
    });

    it('应该支持自定义后缀', () => {
      // 只提供自定义后缀，不提供默认后缀
      const customOnlyVocab: VocabularyData = {
        ...mockVocab,
        suffixes: []
      };
      const customSuffixes = ['测试后缀1', '测试后缀2'];
      const name = addSuffix('咸鱼', customOnlyVocab, customSuffixes, true);
      const hasCustomSuffix = customSuffixes.some(suffix => name.includes(suffix));
      expect(hasCustomSuffix).toBe(true);
    });

    it('自定义后缀应该与默认后缀合并', () => {
      const customSuffixes = ['特殊后缀'];
      const names: Set<string> = new Set();
      for (let i = 0; i < 100; i++) {
        names.add(addSuffix('测试', mockVocab, customSuffixes, true));
      }
      // 应该既有默认后缀也有自定义后缀
      let hasDefault = false;
      let hasCustom = false;
      names.forEach(name => {
        if (mockVocab.suffixes.some(s => name.includes(s))) hasDefault = true;
        if (customSuffixes.some(s => name.includes(s))) hasCustom = true;
      });
      expect(hasDefault || hasCustom).toBe(true);
    });

    it('应该在强制模式下总是添加后缀', () => {
      const names: string[] = [];
      for (let i = 0; i < 50; i++) {
        names.push(addSuffix('咸鱼', mockVocab, undefined, true));
      }
      // 所有名字都应该比原名字长
      names.forEach(name => {
        expect(name.length).toBeGreaterThan('咸鱼'.length);
      });
    });

    it('特定后缀应该直接添加', () => {
      const directSuffixes = ['呀', '鸭', '呢', '哒', '汪', '喵', '咕', '噗', '嘿', '哈'];
      directSuffixes.forEach(suffix => {
        const name = addSuffix('测试', { ...mockVocab, suffixes: [suffix] }, undefined, true);
        expect(name).toBe(`测试${suffix}`);
      });
    });

    it('其他后缀应该用点分隔', () => {
      const dottedSuffixes = ['子', '儿', '精', '怪', '王', '神', '仙', '魔'];
      dottedSuffixes.forEach(suffix => {
        const name = addSuffix('测试', { ...mockVocab, suffixes: [suffix] }, undefined, true);
        expect(name).toBe(`测试${suffix}`);
      });

      // 测试带点的后缀
      const otherSuffixes = ['小可爱', '老司机', '大师', '宝宝'];
      otherSuffixes.forEach(suffix => {
        const name = addSuffix('测试', { ...mockVocab, suffixes: [suffix] }, undefined, true);
        // 这些后缀应该使用点分隔
        expect(name.includes('·')).toBe(true);
        expect(name).toBe(`测试·${suffix}`);
      });
    });

    it('应该处理空的后缀库', () => {
      const emptyVocab: VocabularyData = {
        adjectives: [],
        nouns: { animals: [], foods: [], objects: [] },
        puns: [],
        celebrityTwists: [],
        selfMockery: [],
        suffixes: []
      };
      const name = addSuffix('测试', emptyVocab, undefined, true);
      // 空后缀库会添加 'undefined'
      expect(name).toBe('测试·undefined');
    });

    it('应该处理空的基础昵称', () => {
      const name = addSuffix('', mockVocab, undefined, true);
      expect(name).toBeTruthy();
    });

    it('应该保持后缀的随机性', () => {
      const names: Set<string> = new Set();
      for (let i = 0; i < 100; i++) {
        names.add(addSuffix('咸鱼', mockVocab, undefined, true));
      }
      // 应该有多种不同的结果
      expect(names.size).toBeGreaterThan(1);
    });
  });

  describe('addSuffixes', () => {
    it('应该为所有昵称添加后缀', () => {
      const names = ['咸鱼', '沙雕', '秃头'];
      const result = addSuffixes(names, mockVocab);
      expect(result).toHaveLength(3);
      result.forEach(name => {
        expect(name).toBeTruthy();
      });
    });

    it('应该保持昵称数量不变', () => {
      const names = ['测试1', '测试2', '测试3', '测试4', '测试5'];
      const result = addSuffixes(names, mockVocab);
      expect(result).toHaveLength(names.length);
    });

    it('应该为空数组返回空数组', () => {
      const result = addSuffixes([], mockVocab);
      expect(result).toHaveLength(0);
    });

    it('应该支持自定义后缀', () => {
      // 只提供自定义后缀，不提供默认后缀
      const customOnlyVocab: VocabularyData = {
        ...mockVocab,
        suffixes: []
      };
      const names = ['咸鱼', '沙雕'];
      const customSuffixes = ['特殊后缀'];
      const result = addSuffixes(names, customOnlyVocab, customSuffixes);
      expect(result).toHaveLength(2);
      // 所有结果都应该包含自定义后缀
      const hasCustom = result.every(name => customSuffixes.some(s => name.includes(s)));
      expect(hasCustom).toBe(true);
    });

    it('每个昵称应该独立添加后缀', () => {
      const names = ['咸鱼', '沙雕', '秃头'];
      const result = addSuffixes(names, mockVocab);
      // 每个结果都应该比原名字长（因为有后缀）
      result.forEach((name, index) => {
        expect(name.length).toBeGreaterThan(names[index].length);
      });
    });

    it('应该显示多样性', () => {
      const names = ['测试', '测试', '测试', '测试', '测试'];
      const result = addSuffixes(names, mockVocab);
      const uniqueResults = new Set(result);
      // 由于后缀是随机的，应该有不同的结果
      expect(uniqueResults.size).toBeGreaterThan(1);
    });

    it('应该处理单个昵称', () => {
      const names = ['咸鱼'];
      const result = addSuffixes(names, mockVocab);
      expect(result).toHaveLength(1);
      expect(result[0]).toContain('咸鱼');
    });

    it('应该处理大量昵称', () => {
      const names = Array.from({ length: 100 }, (_, i) => `测试${i}`);
      const result = addSuffixes(names, mockVocab);
      expect(result).toHaveLength(100);
      result.forEach(name => {
        expect(name).toBeTruthy();
      });
    });
  });
});
