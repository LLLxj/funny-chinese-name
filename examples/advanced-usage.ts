/**
 * 高级用法示例
 */
import { FunnyNameGenerator, generateMany } from '../src';

console.log('=== 高级用法示例 ===\n');

// 1. 创建专属词汇库的生成器
console.log('1. 程序员专属昵称生成器:');
const programmerGenerator = new FunnyNameGenerator({
  customAdjectives: [
    '全栈', '后端', '前端', 'DevOps', '架构师',
    '秃头', '加班', '调试', '部署', '上线'
  ],
  customNouns: [
    '工程师', '开发者', '码农', '极客', '黑客',
    '程序员', '攻城狮', '代码', 'Bug', 'Feature'
  ],
  customSuffixes: ['大佬', '萌新', '老铁', '铁子'],
  style: 'adjective',
  withSuffix: true
});

const programmerNames = programmerGenerator.generateMany(10);
programmerNames.forEach((name, i) => {
  console.log(`   ${i + 1}. ${name}`);
});
console.log();

// 2. 游戏玩家专属
console.log('2. 游戏玩家专属昵称:');
const gamerNames = generateMany(10, {
  customAdjectives: [
    '超强', '菜鸟', '欧皇', '非酋', '坦克',
    '输出', '辅助', '打野', '上单', '中单'
  ],
  customNouns: [
    '玩家', '王者', '青铜', '白银', '黄金',
    '铂金', '钻石', '大师', '宗师', '王者'
  ],
  style: 'adjective',
  withSuffix: true
});

gamerNames.forEach((name, i) => {
  console.log(`   ${i + 1}. ${name}`);
});
console.log();

// 3. 动态词汇管理
console.log('3. 动态更新词汇库:');
const dynamicGenerator = new FunnyNameGenerator();

console.log('   初始生成:');
console.log(`   ${dynamicGenerator.generate()}\n`);

console.log('   添加自定义词汇后:');
dynamicGenerator.updateConfig({
  customAdjectives: ['开心', '快乐'],
  customNouns: ['小天使']
});
console.log(`   ${dynamicGenerator.generate()}\n`);

// 4. 获取和使用当前词汇库
console.log('4. 查看当前词汇库:');
const vocab = dynamicGenerator.getVocabulary();
console.log(`   形容词数量: ${vocab.adjectives.length}`);
console.log(`   谐音梗数量: ${vocab.puns.length}`);
console.log(`   自黑梗数量: ${vocab.selfMockery.length}`);
console.log();

// 5. 长度控制
console.log('5. 长度控制示例:');
const shortNames = generateMany(5, {
  maxLength: 5,
  style: 'adjective'
});
console.log('   不超过5个字的昵称:');
shortNames.forEach((name, i) => {
  console.log(`   ${i + 1}. ${name} (${name.length}字)`);
});
console.log();

// 6. 风格混合生成
console.log('6. 多风格混合批量生成:');
const mixedNames = generateMany(20, {
  style: ['adjective', 'pun', 'self-mockery'],
  withSuffix: true
});
mixedNames.forEach((name, i) => {
  console.log(`   ${i + 1}. ${name}`);
});
