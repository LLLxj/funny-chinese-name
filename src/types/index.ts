/**
 * 生成风格类型
 */
export type NameStyle =
  | 'adjective'      // 形容词 + 名词/动物/食物
  | 'pun'            // 谐音梗/双关
  | 'celebrity'      // 名人/成语扭曲
  | 'self-mockery'   // 沙雕自黑
  | 'random';        // 随机混合

/**
 * 生成器配置选项
 */
export interface GeneratorConfig {
  /** 生成风格 */
  style?: NameStyle | NameStyle[];
  /** 是否添加后缀 */
  withSuffix?: boolean;
  /** 自定义后缀列表 */
  customSuffixes?: string[];
  /** 自定义形容词 */
  customAdjectives?: string[];
  /** 自定义名词 */
  customNouns?: string[];
  /** 自定义谐音梗 */
  customPuns?: string[];
  /** 自定义名人/成语梗 */
  customCelebrityTwists?: string[];
  /** 自定义自黑梗 */
  customSelfMockery?: string[];
  /** 最大长度限制 */
  maxLength?: number;
}

/**
 * 词汇数据结构
 */
export interface VocabularyData {
  adjectives: string[];
  nouns: {
    animals: string[];
    foods: string[];
    objects: string[];
  };
  puns: string[];
  celebrityTwists: string[];
  selfMockery: string[];
  suffixes: string[];
}
