/**
 * 基础用法示例
 */
import { generate, generateMany, FunnyNameGenerator } from '../src';

console.log('=== 基础用法示例 ===\n');

// 1. 生成单个昵称
console.log('1. 生成单个随机昵称:');
const name1 = generate();
console.log(`   ${name1}\n`);

// 2. 批量生成
console.log('2. 批量生成 10 个昵称:');
const names = generateMany(10);
names.forEach((name, i) => {
  console.log(`   ${i + 1}. ${name}`);
});
console.log();

// 3. 不同风格
console.log('3. 不同风格的昵称:');
console.log(`   形容词风格: ${generate({ style: 'adjective' })}`);
console.log(`   谐音梗风格: ${generate({ style: 'pun' })}`);
console.log(`   名人扭曲风格: ${generate({ style: 'celebrity' })}`);
console.log(`   自黑风格: ${generate({ style: 'self-mockery' })}`);
console.log();

// 4. 添加后缀
console.log('4. 带后缀的昵称:');
const withSuffix = generate({ withSuffix: true });
console.log(`   ${withSuffix}\n`);

// 5. 自定义词汇
console.log('5. 自定义词汇:');
const custom = generate({
  customAdjectives: ['暴躁', '佛系'],
  customNouns: ['程序员', '设计师'],
  withSuffix: true
});
console.log(`   ${custom}\n`);

// 6. 使用生成器类
console.log('6. 使用生成器类:');
const generator = new FunnyNameGenerator({
  style: ['adjective', 'pun'],
  withSuffix: true
});

console.log('   生成 5 个昵称:');
const genNames = generator.generateMany(5);
genNames.forEach((name, i) => {
  console.log(`   ${i + 1}. ${name}`);
});

// 动态更新配置
generator.updateConfig({ style: 'self-mockery' });
console.log(`\n   更新配置后: ${generator.generate()}`);
