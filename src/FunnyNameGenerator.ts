import { NameStyle, GeneratorConfig, VocabularyData } from './types';
import { defaultVocabulary } from './data/vocabulary';
import { generateAdjectiveName, generateAdjectiveNames } from './generators/adjective';
import { generatePunName, generatePunNames } from './generators/pun';
import { generateCelebrityName, generateCelebrityNames } from './generators/celebrity';
import { generateSelfMockeryName, generateSelfMockeryNames } from './generators/selfMockery';
import { generateRandomName, generateRandomNames } from './generators/random';
import { addSuffix, addSuffixes } from './generators/suffix';

/**
 * 搞笑中文昵称生成器
 */
export class FunnyNameGenerator {
  private vocabulary: VocabularyData;

  constructor(config?: GeneratorConfig) {
    this.vocabulary = this.mergeVocabulary(config);
  }

  /**
   * 合并自定义词汇与默认词汇
   */
  private mergeVocabulary(config?: GeneratorConfig): VocabularyData {
    const merged: VocabularyData = {
      adjectives: [...defaultVocabulary.adjectives],
      nouns: {
        animals: [...defaultVocabulary.nouns.animals],
        foods: [...defaultVocabulary.nouns.foods],
        objects: [...defaultVocabulary.nouns.objects]
      },
      puns: [...defaultVocabulary.puns],
      celebrityTwists: [...defaultVocabulary.celebrityTwists],
      selfMockery: [...defaultVocabulary.selfMockery],
      suffixes: [...defaultVocabulary.suffixes]
    };

    if (config?.customAdjectives) {
      merged.adjectives.push(...config.customAdjectives);
    }

    if (config?.customNouns) {
      if (config.customNouns.length > 0) {
        merged.nouns.animals.push(...config.customNouns);
        merged.nouns.foods.push(...config.customNouns);
        merged.nouns.objects.push(...config.customNouns);
      }
    }

    if (config?.customPuns) {
      merged.puns.push(...config.customPuns);
    }

    if (config?.customCelebrityTwists) {
      merged.celebrityTwists.push(...config.customCelebrityTwists);
    }

    if (config?.customSelfMockery) {
      merged.selfMockery.push(...config.customSelfMockery);
    }

    if (config?.customSuffixes) {
      merged.suffixes.push(...config.customSuffixes);
    }

    return merged;
  }

  /**
   * 生成单个昵称
   */
  generate(config?: GeneratorConfig): string {
    const effectiveConfig = { ...config };
    const style = effectiveConfig.style || 'random';

    // 确定使用的风格
    const styles = Array.isArray(style) ? style : [style];
    const selectedStyle = styles[Math.floor(Math.random() * styles.length)];

    // 生成基础昵称
    let name: string;

    switch (selectedStyle) {
      case 'adjective':
        name = generateAdjectiveName(this.vocabulary);
        break;
      case 'pun':
        name = generatePunName(this.vocabulary);
        break;
      case 'celebrity':
        name = generateCelebrityName(this.vocabulary);
        break;
      case 'self-mockery':
        name = generateSelfMockeryName(this.vocabulary);
        break;
      case 'random':
      default:
        name = generateRandomName(this.vocabulary);
        break;
    }

    // 添加后缀
    if (effectiveConfig.withSuffix) {
      name = addSuffix(name, this.vocabulary, effectiveConfig.customSuffixes);
    }

    // 应用长度限制
    if (effectiveConfig.maxLength !== undefined) {
      if (effectiveConfig.maxLength === 0) {
        name = '';
      } else if (name.length > effectiveConfig.maxLength) {
        name = name.substring(0, effectiveConfig.maxLength);
      }
    }

    return name;
  }

  /**
   * 批量生成昵称
   * @param count 生成数量
   * @param config 生成配置（会临时覆盖生成器配置）
   */
  generateMany(count: number, config?: GeneratorConfig): string[] {
    // 处理无效数量
    if (count <= 0 || !Number.isFinite(count)) {
      return [];
    }

    const effectiveConfig = config ? { ...config } : {};
    const style = effectiveConfig.style || 'random';
    const styles = Array.isArray(style) ? style : [style];

    let names: string[] = [];

    // 为每种风格分配名额
    const namesPerStyle = Math.ceil(count / styles.length);

    for (const selectedStyle of styles) {
      let styleNames: string[] = [];

      switch (selectedStyle) {
        case 'adjective':
          styleNames = generateAdjectiveNames(this.vocabulary, namesPerStyle);
          break;
        case 'pun':
          styleNames = generatePunNames(this.vocabulary, namesPerStyle);
          break;
        case 'celebrity':
          styleNames = generateCelebrityNames(this.vocabulary, namesPerStyle);
          break;
        case 'self-mockery':
          styleNames = generateSelfMockeryNames(this.vocabulary, namesPerStyle);
          break;
        case 'random':
        default:
          styleNames = generateRandomNames(this.vocabulary, namesPerStyle);
          break;
      }

      names.push(...styleNames);
    }

    // 截取指定数量
    names = names.slice(0, count);

    // 添加后缀
    if (effectiveConfig.withSuffix) {
      names = addSuffixes(names, this.vocabulary, effectiveConfig.customSuffixes);
    }

    // 应用长度限制
    if (effectiveConfig.maxLength !== undefined) {
      if (effectiveConfig.maxLength === 0) {
        names = names.map(() => '');
      } else {
        names = names.map(name =>
          name.length > effectiveConfig.maxLength!
            ? name.substring(0, effectiveConfig.maxLength!)
            : name
        );
      }
    }

    return names;
  }

  /**
   * 更新配置
   */
  updateConfig(config: GeneratorConfig): void {
    this.vocabulary = this.mergeVocabulary(config);
  }

  /**
   * 获取当前词汇库
   * 返回深拷贝以防止外部修改
   */
  getVocabulary(): VocabularyData {
    return JSON.parse(JSON.stringify(this.vocabulary));
  }
}
