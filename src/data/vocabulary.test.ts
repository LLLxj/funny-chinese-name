import { defaultVocabulary, getRandomElement, getRandomElements } from './vocabulary';

describe('vocabulary data', () => {
  describe('defaultVocabulary', () => {
    it('应该包含所有必需的字段', () => {
      expect(defaultVocabulary).toBeDefined();
      expect(defaultVocabulary.adjectives).toBeDefined();
      expect(defaultVocabulary.nouns).toBeDefined();
      expect(defaultVocabulary.puns).toBeDefined();
      expect(defaultVocabulary.celebrityTwists).toBeDefined();
      expect(defaultVocabulary.selfMockery).toBeDefined();
      expect(defaultVocabulary.suffixes).toBeDefined();
    });

    it('形容词列表应该不为空', () => {
      expect(defaultVocabulary.adjectives.length).toBeGreaterThan(0);
      defaultVocabulary.adjectives.forEach(adj => {
        expect(typeof adj).toBe('string');
        expect(adj.length).toBeGreaterThan(0);
      });
    });

    it('名词应该包含三个分类', () => {
      expect(defaultVocabulary.nouns.animals).toBeDefined();
      expect(defaultVocabulary.nouns.foods).toBeDefined();
      expect(defaultVocabulary.nouns.objects).toBeDefined();
    });

    it('动物列表应该不为空', () => {
      expect(defaultVocabulary.nouns.animals.length).toBeGreaterThan(0);
      defaultVocabulary.nouns.animals.forEach(animal => {
        expect(typeof animal).toBe('string');
        expect(animal.length).toBeGreaterThan(0);
      });
    });

    it('食物列表应该不为空', () => {
      expect(defaultVocabulary.nouns.foods.length).toBeGreaterThan(0);
      defaultVocabulary.nouns.foods.forEach(food => {
        expect(typeof food).toBe('string');
        expect(food.length).toBeGreaterThan(0);
      });
    });

    it('物品列表应该不为空', () => {
      expect(defaultVocabulary.nouns.objects.length).toBeGreaterThan(0);
      defaultVocabulary.nouns.objects.forEach(obj => {
        expect(typeof obj).toBe('string');
        expect(obj.length).toBeGreaterThan(0);
      });
    });

    it('谐音梗列表应该不为空', () => {
      expect(defaultVocabulary.puns.length).toBeGreaterThan(0);
      defaultVocabulary.puns.forEach(pun => {
        expect(typeof pun).toBe('string');
        expect(pun.length).toBeGreaterThan(0);
      });
    });

    it('名人梗列表应该不为空', () => {
      expect(defaultVocabulary.celebrityTwists.length).toBeGreaterThan(0);
      defaultVocabulary.celebrityTwists.forEach(twist => {
        expect(typeof twist).toBe('string');
        expect(twist.length).toBeGreaterThan(0);
      });
    });

    it('自黑梗列表应该不为空', () => {
      expect(defaultVocabulary.selfMockery.length).toBeGreaterThan(0);
      defaultVocabulary.selfMockery.forEach(mockery => {
        expect(typeof mockery).toBe('string');
        expect(mockery.length).toBeGreaterThan(0);
      });
    });

    it('后缀列表应该不为空', () => {
      expect(defaultVocabulary.suffixes.length).toBeGreaterThan(0);
      defaultVocabulary.suffixes.forEach(suffix => {
        expect(typeof suffix).toBe('string');
        expect(suffix.length).toBeGreaterThan(0);
      });
    });

    it('所有词汇应该都是中文字符', () => {
      const checkChinese = (str: string) => /^[\u4e00-\u9fa5]+$/.test(str);

      defaultVocabulary.adjectives.forEach(adj => {
        expect(checkChinese(adj)).toBe(true);
      });

      [...defaultVocabulary.nouns.animals,
        ...defaultVocabulary.nouns.foods,
        ...defaultVocabulary.nouns.objects].forEach(noun => {
        expect(checkChinese(noun)).toBe(true);
      });

      defaultVocabulary.puns.forEach(pun => {
        expect(checkChinese(pun)).toBe(true);
      });

      defaultVocabulary.celebrityTwists.forEach(twist => {
        expect(checkChinese(twist)).toBe(true);
      });

      defaultVocabulary.selfMockery.forEach(mockery => {
        expect(checkChinese(mockery)).toBe(true);
      });

      defaultVocabulary.suffixes.forEach(suffix => {
        expect(checkChinese(suffix)).toBe(true);
      });
    });
  });

  describe('getRandomElement', () => {
    it('应该从数组中随机选择一个元素', () => {
      const array = ['a', 'b', 'c', 'd', 'e'];
      const result = getRandomElement(array);
      expect(array).toContain(result);
    });

    it('应该对单元素数组有效', () => {
      const array = ['single'];
      const result = getRandomElement(array);
      expect(result).toBe('single');
    });

    it('应该对空数组返回 undefined', () => {
      const array: string[] = [];
      const result = getRandomElement(array);
      expect(result).toBeUndefined();
    });

    it('多次调用应该覆盖所有元素（概率性）', () => {
      const array = ['a', 'b', 'c'];
      const results = new Set<string>();
      for (let i = 0; i < 100; i++) {
        results.add(getRandomElement(array));
      }
      // 100次调用应该覆盖所有3个元素
      expect(results.size).toBe(3);
    });

    it('应该返回有效的类型', () => {
      const array = [1, 2, 3, 4, 5];
      const result = getRandomElement(array);
      expect(typeof result).toBe('number');
    });
  });

  describe('getRandomElements', () => {
    it('应该返回指定数量的元素', () => {
      const array = ['a', 'b', 'c', 'd', 'e'];
      const result = getRandomElements(array, 3);
      expect(result).toHaveLength(3);
    });

    it('返回的元素应该不重复', () => {
      const array = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
      const result = getRandomElements(array, 5);
      const uniqueResult = new Set(result);
      expect(uniqueResult.size).toBe(5);
    });

    it('所有返回的元素应该在原数组中', () => {
      const array = ['a', 'b', 'c', 'd', 'e'];
      const result = getRandomElements(array, 3);
      result.forEach(item => {
        expect(array).toContain(item);
      });
    });

    it('请求数量为0应该返回空数组', () => {
      const array = ['a', 'b', 'c'];
      const result = getRandomElements(array, 0);
      expect(result).toHaveLength(0);
    });

    it('请求数量为负数应该返回空数组', () => {
      const array = ['a', 'b', 'c'];
      const result = getRandomElements(array, -5);
      expect(result).toHaveLength(0);
    });

    it('请求数量超过数组长度应该返回全部元素', () => {
      const array = ['a', 'b', 'c'];
      const result = getRandomElements(array, 10);
      expect(result).toHaveLength(3);
      const uniqueResult = new Set(result);
      expect(uniqueResult.size).toBe(3);
    });

    it('应该对空数组返回空数组', () => {
      const array: string[] = [];
      const result = getRandomElements(array, 5);
      expect(result).toHaveLength(0);
    });

    it('应该对单元素数组有效', () => {
      const array = ['single'];
      const result = getRandomElements(array, 1);
      expect(result).toEqual(['single']);
    });

    it('应该保持原始数组不变', () => {
      const array = ['a', 'b', 'c', 'd', 'e'];
      const originalArray = [...array];
      getRandomElements(array, 3);
      expect(array).toEqual(originalArray);
    });

    it('多次调用应该产生不同的结果（概率性）', () => {
      const array = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
      const results = new Set<string>();
      for (let i = 0; i < 20; i++) {
        const elements = getRandomElements(array, 5);
        elements.forEach(el => results.add(el));
      }
      // 20次随机选择应该覆盖大部分元素
      expect(results.size).toBeGreaterThan(5);
    });
  });
});
