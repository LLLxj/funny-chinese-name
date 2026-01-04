# 搞笑中文昵称生成器

一个功能强大、可配置的搞笑中文昵称生成器 npm 包，支持多种风格和自定义配置。

## 特性

-  **多种生成风格**
  - 形容词 + 名词/动物/食物（e.g. 咸鱼王、沙雕网友）
  - 谐音梗/双关（e.g. 范统=饭桶、朱逸群=猪一群）
  - 名人/成语扭曲（e.g. 诸葛亮晶晶、唐僧洗头用飘柔）
  - 沙雕自黑（e.g. 秃头少女、单身狗子）
  - 随机混合

-  **灵活配置**
  - 可自定义词汇库
  - 支持添加随机后缀
  - 可限制昵称长度
  - 支持批量生成

-  **TypeScript 支持**
  - 完整的类型定义
  - 类型安全

-  **CLI 工具**
  - 命令行快速生成
  - 丰富的参数选项

## 安装

```bash
npm install funny-chinese-name
```

## 快速开始

### 基础用法

```typescript
import { generate, generateMany } from 'funny-chinese-name';

// 生成单个随机昵称
const name = generate();
console.log(name); // 输出: "咸鱼王"

// 批量生成 10 个昵称
const names = generateMany(10);
console.log(names);
```

### 指定风格

```typescript
import { generate } from 'funny-chinese-name';

// 形容词 + 名词风格
const name1 = generate({ style: 'adjective' });

// 谐音梗风格
const name2 = generate({ style: 'pun' });

// 名人扭曲风格
const name3 = generate({ style: 'celebrity' });

// 自黑风格
const name4 = generate({ style: 'self-mockery' });

// 混合多种风格
const name5 = generate({ style: ['adjective', 'pun', 'self-mockery'] });
```

### 添加后缀

```typescript
import { generate } from 'funny-chinese-name';

const name = generate({
  style: 'adjective',
  withSuffix: true
});
console.log(name); // 输出: "咸鱼王·小可爱"
```

### 自定义词汇

```typescript
import { generate } from 'funny-chinese-name';

const name = generate({
  customAdjectives: ['暴躁', '佛系'],
  customNouns: ['程序员', '设计师'],
  customSuffixes: ['酱', '喵']
});
console.log(name); // 输出: "暴躁程序员·喵"
```

### 限制长度

```typescript
import { generate } from 'funny-chinese-name';

const name = generate({
  maxLength: 6
});
console.log(name); // 输出不超过 6 个字的昵称
```

### 使用生成器类

```typescript
import { FunnyNameGenerator } from 'funny-chinese-name';

// 创建生成器实例
const generator = new FunnyNameGenerator({
  style: 'adjective',
  withSuffix: true
});

// 生成昵称
const name1 = generator.generate();
const name2 = generator.generate();

// 批量生成
const names = generator.generateMany(10);

// 动态更新配置
generator.updateConfig({ style: 'pun' });
const name3 = generator.generate();

// 获取当前词汇库
const vocab = generator.getVocabulary();
console.log(vocab);
```

## CLI 使用

安装后可以直接使用命令行工具：

```bash
# 生成单个昵称
funny-name

# 生成多个昵称
funny-name -n 10

# 指定风格
funny-name -s adjective
funny-name -s pun,celebrity

# 添加后缀
funny-name --suffix

# 限制长度
funny-name --max-length 8

# 组合使用
funny-name -n 5 -s adjective,pun --suffix --max-length 10

# 查看帮助
funny-name --help
```

## API 文档

### `generate(config?: GeneratorConfig): string`

生成单个昵称。

**参数：**
- `config` - 生成配置选项

**返回：**
- 生成的昵称字符串

### `generateMany(count: number, config?: GeneratorConfig): string[]`

批量生成昵称。

**参数：**
- `count` - 生成数量
- `config` - 生成配置选项

**返回：**
- 生成的昵称数组

### `FunnyNameGenerator`

生成器类，提供更灵活的 API。

**构造函数：**
```typescript
new FunnyNameGenerator(config?: GeneratorConfig)
```

**方法：**
- `generate(config?: GeneratorConfig): string` - 生成单个昵称
- `generateMany(count: number, config?: GeneratorConfig): string[]` - 批量生成昵称
- `updateConfig(config: GeneratorConfig): void` - 更新配置
- `getVocabulary(): VocabularyData` - 获取当前词汇库

## 配置选项

### `GeneratorConfig`

```typescript
interface GeneratorConfig {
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
```

### `NameStyle`

生成风格类型：

- `'adjective'` - 形容词 + 名词/动物/食物
- `'pun'` - 谐音梗/双关
- `'celebrity'` - 名人/成语扭曲
- `'self-mockery'` - 沙雕自黑
- `'random'` - 随机混合（默认）

## 开发

```bash
# 安装依赖
npm install

# 构建
npm run build

# 运行测试
npm test

# 开发模式（监听文件变化）
npm run dev
```

## 示例

更多示例请查看 [examples](./examples) 目录。

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！

## 作者

LLLxj

---

**享受生成搞笑昵称的乐趣！**
