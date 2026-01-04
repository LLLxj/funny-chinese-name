/**
 * 搞笑中文昵称生成器
 *
 * @example
 * ```typescript
 * import { generate, generateMany, FunnyNameGenerator } from 'funny-chinese-name';
 *
 * // 快速生成单个昵称
 * const name = generate();
 *
 * // 批量生成
 * const names = generateMany(10);
 *
 * // 使用生成器类
 * const generator = new FunnyNameGenerator({ style: 'adjective', withSuffix: true });
 * const customName = generator.generate();
 * ```
 */

// 导出类型
export type {
  NameStyle,
  GeneratorConfig,
  VocabularyData
} from './types';

// 导入类型
import type { NameStyle } from './types';

// 导出主类
export { FunnyNameGenerator } from './FunnyNameGenerator';

// 导出便捷函数
import { FunnyNameGenerator } from './FunnyNameGenerator';
import { GeneratorConfig } from './types';

/**
 * 快捷生成单个昵称
 * 默认随机混合两种风格生成
 *
 * @param config - 生成配置
 * @returns 生成的昵称
 *
 * @example
 * ```typescript
 * const name = generate(); // 默认随机混合两种风格
 * const name2 = generate({ style: 'adjective', withSuffix: true }); // 指定风格和添加后缀
 * ```
 */
export function generate(config?: GeneratorConfig): string {
  // 分离词汇配置和生成配置
  const vocabConfig = {
    customAdjectives: config?.customAdjectives,
    customNouns: config?.customNouns,
    customPuns: config?.customPuns,
    customCelebrityTwists: config?.customCelebrityTwists,
    customSelfMockery: config?.customSelfMockery,
    customSuffixes: config?.customSuffixes
  };

  const generator = new FunnyNameGenerator(vocabConfig);

  // 如果没有指定风格，默认随机选择两种风格混合
  const effectiveConfig = config ? { ...config } : {};
  if (!effectiveConfig.style) {
    effectiveConfig.style = getRandomTwoStyles();
  }

  return generator.generate(effectiveConfig);
}

/**
 * 随机选择两种风格
 */
function getRandomTwoStyles(): NameStyle[] {
  const allStyles: NameStyle[] = ['adjective', 'pun', 'celebrity', 'self-mockery'];
  // 随机打乱
  const shuffled = allStyles.sort(() => Math.random() - 0.5);
  // 返回前两种
  return [shuffled[0], shuffled[1]];
}

/**
 * 快捷批量生成昵称
 *
 * @param count - 生成数量
 * @param config - 生成配置
 * @returns 生成的昵称数组
 *
 * @example
 * ```typescript
 * const names = generateMany(10); // 生成10个随机风格昵称
 * const names2 = generateMany(5, { style: ['adjective', 'pun'] }); // 混合风格
 * ```
 */
export function generateMany(count: number, config?: GeneratorConfig): string[] {
  // 分离词汇配置和生成配置
  const vocabConfig = {
    customAdjectives: config?.customAdjectives,
    customNouns: config?.customNouns,
    customPuns: config?.customPuns,
    customCelebrityTwists: config?.customCelebrityTwists,
    customSelfMockery: config?.customSelfMockery,
    customSuffixes: config?.customSuffixes
  };

  const generator = new FunnyNameGenerator(vocabConfig);
  return generator.generateMany(count, config);
}

/**
 * 创建可复用的生成器实例
 *
 * @param config - 初始配置
 * @returns 生成器实例
 *
 * @example
 * ```typescript
 * const generator = createGenerator({ style: 'self-mockery' });
 * const name1 = generator.generate();
 * const name2 = generator.generate();
 * ```
 */
export function createGenerator(config?: GeneratorConfig): FunnyNameGenerator {
  return new FunnyNameGenerator(config);
}

// 导出默认词汇数据（供高级用户自定义）
export { defaultVocabulary } from './data/vocabulary';
