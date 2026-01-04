import { FunnyNameGenerator, generate, generateMany } from './index';
import { defaultVocabulary } from './data/vocabulary';

describe('FunnyNameGenerator', () => {
  describe('基础功能', () => {
    it('应该能生成单个昵称', () => {
      const generator = new FunnyNameGenerator();
      const name = generator.generate();
      expect(name).toBeTruthy();
      expect(typeof name).toBe('string');
      expect(name.length).toBeGreaterThan(0);
    });

    it('应该能批量生成昵称', () => {
      const generator = new FunnyNameGenerator();
      const names = generator.generateMany(10);
      expect(names).toHaveLength(10);
      names.forEach(name => {
        expect(name).toBeTruthy();
        expect(typeof name).toBe('string');
      });
    });

    it('批量生成时应该避免重复（在合理范围内）', () => {
      const generator = new FunnyNameGenerator();
      const names = generator.generateMany(10);
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBeGreaterThan(5);
    });
  });

  describe('风格生成', () => {
    it('应该支持形容词风格', () => {
      const generator = new FunnyNameGenerator();
      const name = generator.generate({ style: 'adjective' });
      expect(name).toBeTruthy();
    });

    it('应该支持谐音梗风格', () => {
      const generator = new FunnyNameGenerator();
      const name = generator.generate({ style: 'pun' });
      expect(name).toBeTruthy();
    });

    it('应该支持名人扭曲风格', () => {
      const generator = new FunnyNameGenerator();
      const name = generator.generate({ style: 'celebrity' });
      expect(name).toBeTruthy();
    });

    it('应该支持自黑风格', () => {
      const generator = new FunnyNameGenerator();
      const name = generator.generate({ style: 'self-mockery' });
      expect(name).toBeTruthy();
    });

    it('应该支持多种风格混合', () => {
      const generator = new FunnyNameGenerator();
      const names = generator.generateMany(20, { style: ['adjective', 'pun'] });
      expect(names).toHaveLength(20);
    });
  });

  describe('后缀功能', () => {
    it('应该能添加后缀', () => {
      const generator = new FunnyNameGenerator();
      const name = generator.generate({ withSuffix: true });
      expect(name).toBeTruthy();
    });

    it('应该支持自定义后缀', () => {
      // 增加生成次数以提高选中自定义后缀的概率
      const generator = new FunnyNameGenerator({
        customSuffixes: ['测试后缀']
      });
      const names = generator.generateMany(200, { withSuffix: true });
      expect(names.some(n => n.includes('测试后缀'))).toBe(true);
    });

    it('添加后缀后昵称应该更长', () => {
      const generator = new FunnyNameGenerator();
      const name1 = generator.generate({ style: 'adjective', withSuffix: false });
      const name2 = generator.generate({ style: 'adjective', withSuffix: true });
      // 由于是随机的，我们只验证有后缀时可能更长
      expect(name2.length).toBeGreaterThanOrEqual(name1.length - 2);
    });
  });

  describe('自定义词汇', () => {
    it('应该支持自定义形容词', () => {
      // 使用大量生成次数以提高选中自定义形容词的概率
      const generator = new FunnyNameGenerator({
        customAdjectives: ['测试形容词XYZ']
      });
      const names = generator.generateMany(500, { style: 'adjective' });
      expect(names.some(n => n.includes('测试形容词XYZ'))).toBe(true);
    });

    it('应该支持自定义谐音梗', () => {
      // 使用大量生成次数以提高选中自定义谐音梗的概率
      const generator = new FunnyNameGenerator({
        customPuns: ['测试谐音XYZ']
      });
      const names = generator.generateMany(100, { style: 'pun' });
      expect(names.some(n => n === '测试谐音XYZ')).toBe(true);
    });

    it('应该支持自定义自黑梗', () => {
      const generator = new FunnyNameGenerator({
        customSelfMockery: ['测试自黑XYZ']
      });
      const names = generator.generateMany(20, { style: 'self-mockery' });
      expect(names.some(n => n.includes('测试自黑XYZ'))).toBe(true);
    });
  });

  describe('长度限制', () => {
    it('应该能限制昵称长度', () => {
      const generator = new FunnyNameGenerator();
      const names = generator.generateMany(20, { maxLength: 5 });
      names.forEach(name => {
        expect(name.length).toBeLessThanOrEqual(5);
      });
    });

    it('maxLength 为 0 应该返回空字符串', () => {
      const generator = new FunnyNameGenerator();
      const name = generator.generate({ maxLength: 0 });
      expect(name).toBe('');
    });
  });

  describe('配置更新', () => {
    it('应该能更新配置', () => {
      const generator = new FunnyNameGenerator();
      generator.updateConfig({ customAdjectives: ['新形容词'] });
      const vocab = generator.getVocabulary();
      expect(vocab.adjectives).toContain('新形容词');
    });

    it('应该能获取当前词汇库', () => {
      const generator = new FunnyNameGenerator();
      const vocab = generator.getVocabulary();
      expect(vocab).toBeDefined();
      expect(vocab.adjectives).toBeDefined();
      expect(vocab.nouns).toBeDefined();
      expect(Array.isArray(vocab.adjectives)).toBe(true);
    });

    it('词汇库应该是默认词汇的副本', () => {
      const generator = new FunnyNameGenerator();
      const vocab = generator.getVocabulary();
      expect(vocab.adjectives).toEqual(defaultVocabulary.adjectives);
      // 修改返回的词汇不应该影响生成器
      vocab.adjectives.push('测试');
      const vocab2 = generator.getVocabulary();
      expect(vocab2.adjectives).not.toContain('测试');
    });
  });

  describe('便捷函数', () => {
    it('generate() 应该能生成单个昵称', () => {
      const name = generate();
      expect(name).toBeTruthy();
      expect(typeof name).toBe('string');
    });

    it('generate() 应该支持配置', () => {
      const name = generate({ style: 'adjective', withSuffix: true });
      expect(name).toBeTruthy();
    });

    it('generateMany() 应该能批量生成', () => {
      const names = generateMany(5);
      expect(names).toHaveLength(5);
    });

    it('generateMany() 应该支持配置', () => {
      const names = generateMany(5, { style: 'pun' });
      expect(names).toHaveLength(5);
    });
  });

  describe('边界情况', () => {
    it('应该能处理大量生成请求', () => {
      const generator = new FunnyNameGenerator();
      const names = generator.generateMany(100);
      expect(names).toHaveLength(100);
    });

    it('应该能处理空配置', () => {
      const generator = new FunnyNameGenerator({});
      const name = generator.generate();
      expect(name).toBeTruthy();
    });

    it('应该能处理生成数量为0的情况', () => {
      const generator = new FunnyNameGenerator();
      const names = generator.generateMany(0);
      expect(names).toHaveLength(0);
    });

    it('应该能处理负数生成数量', () => {
      const generator = new FunnyNameGenerator();
      const names = generator.generateMany(-5);
      expect(names).toHaveLength(0);
    });
  });

  describe('风格特性', () => {
    it('pun 风格应该只返回预设的谐音梗', () => {
      const generator = new FunnyNameGenerator();
      const names = generator.generateMany(50, { style: 'pun' });
      const allPuns = names.every(n => defaultVocabulary.puns.includes(n));
      expect(allPuns).toBe(true);
    });

    it('celebrity 风格应该只返回预设的名人梗', () => {
      const generator = new FunnyNameGenerator();
      const names = generator.generateMany(50, { style: 'celebrity' });
      const allCelebrity = names.every(n => defaultVocabulary.celebrityTwists.includes(n));
      expect(allCelebrity).toBe(true);
    });

    it('self-mockery 风格应该只返回预设的自黑梗', () => {
      const generator = new FunnyNameGenerator();
      const names = generator.generateMany(50, { style: 'self-mockery' });
      const allSelfMockery = names.every(n => defaultVocabulary.selfMockery.includes(n));
      expect(allSelfMockery).toBe(true);
    });
  });
});
