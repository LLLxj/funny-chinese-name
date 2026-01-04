#!/usr/bin/env node

/**
 * CLI 工具 - 搞笑中文昵称生成器
 *
 * @example
 * ```bash
 * # 生成单个昵称
 * funny-name
 *
 * # 生成多个昵称
 * funny-name -n 10
 *
 * # 指定风格
 * funny-name -s adjective
 * funny-name -s pun,celebrity
 *
 * # 添加后缀
 * funny-name --suffix
 *
 * # 限制长度
 * funny-name --max-length 8
 * ```
 */

import { generate, generateMany } from './index';
import { NameStyle, GeneratorConfig } from './types';

interface CliArgs {
  count: number;
  styles: NameStyle[];
  withSuffix: boolean;
  maxLength?: number;
  help: boolean;
}

/**
 * 解析命令行参数
 */
function parseArgs(): CliArgs {
  const args = process.argv.slice(2);
  const result: CliArgs = {
    count: 1,
    styles: ['random'],
    withSuffix: false,
    help: false
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    switch (arg) {
      case '-h':
      case '--help':
        result.help = true;
        break;

      case '-n':
      case '--number':
        result.count = parseInt(args[++i]) || 1;
        break;

      case '-s':
      case '--style':
        const styleStr = args[++i];
        result.styles = styleStr.split(',').map(s => s.trim() as NameStyle);
        break;

      case '--suffix':
        result.withSuffix = true;
        break;

      case '--max-length':
        result.maxLength = parseInt(args[++i]) || undefined;
        break;

      default:
        if (arg.startsWith('-')) {
          console.error(`未知参数: ${arg}`);
          process.exit(1);
        }
    }
  }

  return result;
}

/**
 * 显示帮助信息
 */
function showHelp(): void {
  console.log(`
搞笑中文昵称生成器 v1.0.0

用法:
  funny-name [选项]

选项:
  -h, --help              显示帮助信息
  -n, --number <数量>     生成昵称的数量 (默认: 1)
  -s, --style <风格>      生成风格，多个风格用逗号分隔 (默认: random)
                         可选值: adjective, pun, celebrity, self-mockery, random
  --suffix                添加随机后缀
  --max-length <长度>     限制昵称最大长度

示例:
  funny-name                           # 生成1个随机昵称
  funny-name -n 10                     # 生成10个昵称
  funny-name -s adjective              # 生成形容词+名词风格
  funny-name -s pun,celebrity          # 混合多种风格
  funny-name --suffix -n 5             # 生成5个带后缀的昵称
  funny-name --max-length 6            # 生成不超过6个字的昵称

风格说明:
  adjective      形容词 + 名词/动物/食物 (例: 咸鱼王、沙雕网友)
  pun            谐音梗/双关 (例: 范统、朱逸群)
  celebrity      名人/成语扭曲 (例: 诸葛亮晶晶、唐僧洗头用飘柔)
  self-mockery   沙雕自黑 (例: 秃头少女、单身狗子)
  random         随机混合以上风格

更多信息请访问: https://github.com/yourusername/funny-chinese-name
  `);
}

/**
 * 主函数
 */
function main(): void {
  const args = parseArgs();

  if (args.help) {
    showHelp();
    process.exit(0);
  }

  const config: GeneratorConfig = {
    style: args.styles.length === 1 ? args.styles[0] : args.styles,
    withSuffix: args.withSuffix,
    maxLength: args.maxLength
  };

  try {
    const names = args.count === 1
      ? [generate(config)]
      : generateMany(args.count, config);

    names.forEach((name, index) => {
      if (args.count > 1) {
        console.log(`${index + 1}. ${name}`);
      } else {
        console.log(name);
      }
    });
  } catch (error) {
    console.error('生成昵称时出错:', error);
    process.exit(1);
  }
}

// 运行 CLI
main();
