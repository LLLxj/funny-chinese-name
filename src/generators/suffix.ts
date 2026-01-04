import { getRandomElement } from '../data/vocabulary';
import { VocabularyData } from '../types';

/**
 * 生成随机数字后缀
 */
function generateNumberSuffix(): string {
  const types = [
    () => String(Math.floor(Math.random() * 100)), // 0-99
    () => String(Math.floor(Math.random() * 1000)), // 0-999
    () => String(Math.floor(Math.random() * 520) + 1), // 1-520 (1314谐音)
    () => {
      // 生成重复数字如 888, 666
      const digit = Math.floor(Math.random() * 10);
      return String(digit).repeat(3);
    }
  ];
  return getRandomElement(types)();
}

/**
 * 生成随机字母后缀
 */
function generateLetterSuffix(): string {
  const types = [
    // 单个字母
    () => String.fromCharCode(65 + Math.floor(Math.random() * 26)), // A-Z
    () => String.fromCharCode(97 + Math.floor(Math.random() * 26)), // a-z
    // 两个字母
    () => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
      return chars[Math.floor(Math.random() * chars.length)] +
             chars[Math.floor(Math.random() * chars.length)];
    },
    // 简短英文单词
    () => {
      const words = ['OK', 'Hi', 'Yo', 'Ya', 'Xx', 'QwQ', 'OvO', 'Orz'];
      return getRandomElement(words);
    }
  ];
  return getRandomElement(types)();
}

/**
 * 生成混合后缀（数字+字母）
 */
function generateMixedSuffix(): string {
  const types = [
    // 字母+数字
    () => {
      const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
      const num = Math.floor(Math.random() * 100);
      return `${letter}${num}`;
    },
    // 数字+字母
    () => {
      const letter = String.fromCharCode(97 + Math.floor(Math.random() * 26));
      const num = Math.floor(Math.random() * 100);
      return `${num}${letter}`;
    }
  ];
  return getRandomElement(types)();
}

/**
 * 为昵称添加后缀
 * @param name 基础昵称
 * @param vocab 词汇库
 * @param customSuffixes 自定义后缀列表
 * @param forceSuffix 是否强制添加后缀（测试用）
 * @param allowNumberAndLetter 是否允许数字和字母后缀（默认true）
 */
export function addSuffix(
  name: string,
  vocab: VocabularyData,
  customSuffixes?: string[],
  forceSuffix = true,
  allowNumberAndLetter = true
): string {
  const allSuffixes = customSuffixes && customSuffixes.length > 0
    ? [...vocab.suffixes, ...customSuffixes]
    : vocab.suffixes;

  // 随机决定后缀类型：中文后缀、数字、字母、混合
  const suffixType = Math.random();
  let suffix: string;

  // 只有在允许且有多于1个后缀可选时才使用数字和字母后缀
  const shouldUseExtraSuffixes = allowNumberAndLetter &&
    allSuffixes.length > 1 &&
    vocab.suffixes.length > 0;

  if (suffixType < 0.5 || !shouldUseExtraSuffixes) {
    // 50% 概率使用中文后缀，或者不使用额外后缀时
    suffix = getRandomElement(allSuffixes);
  } else if (suffixType < 0.7) {
    // 20% 概率使用数字
    suffix = generateNumberSuffix();
  } else if (suffixType < 0.85) {
    // 15% 概率使用字母
    suffix = generateLetterSuffix();
  } else {
    // 15% 概率使用混合
    suffix = generateMixedSuffix();
  }

  // 随机决定是否添加特殊后缀处理（仅在非强制模式下）
  const shouldAdd = forceSuffix || Math.random() > 0.3;

  if (!shouldAdd) {
    return name;
  }

  // 后缀添加逻辑：部分后缀可能需要特殊处理
  if (['呀', '鸭', '呢', '哒', '汪', '喵', '咕', '噗', '嘿', '哈'].includes(suffix)) {
    return `${name}${suffix}`;
  } else if (['子', '儿', '精', '怪', '王', '神', '仙', '魔'].includes(suffix)) {
    return `${name}${suffix}`;
  } else if (/^\d+$/.test(suffix)) {
    // 纯数字直接添加
    return `${name}${suffix}`;
  } else if (/^[A-Za-z]/.test(suffix)) {
    // 字母开头用点分隔
    return `${name}·${suffix}`;
  } else {
    return `${name}·${suffix}`;
  }
}

/**
 * 批量为昵称添加后缀
 */
export function addSuffixes(names: string[], vocab: VocabularyData, customSuffixes?: string[]): string[] {
  return names.map(name => addSuffix(name, vocab, customSuffixes));
}