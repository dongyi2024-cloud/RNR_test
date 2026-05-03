1.项目类型：人格测试
2.核心设计理念
本项是一个基于 《极乐迪斯科》(Disco Elysium) 叙事风格的人格测试。玩家通过一系列充满存在主义危机、宿醉感、以及抽象网感的文字冒险选择，在 18 道“检定题”后，通灵出潜意识里与之共鸣的 15 位 20 世纪摇滚巨星。
3.视觉与交互风格 (Visual & UI/UX)
风格模板：模仿《极乐迪斯科》对话界面。
背景设计：暗黑色调，油画笔触纹理，带有动态的噪点（Noise）和极其缓慢的流体缩放效果。
文本展示：老式终端打字机效果（Typewriter Effect），文字逐字浮现。
技能标签：选项前带有高亮的技能前缀（如 [电化学]、[半明半暗]），采用不同的高亮颜色。
特效 (VFX)：
点击选项时伴随屏幕抖动或 Glitch（故障） 动画。
关键节点（Q9, Q12 后）全屏黑底白字转场。
音效预留：低频打字声、骰子落地声、电视无信号“哔——”声。
4.技术栈 (Tech Stack)
Framework: React / Next.js
Styling: Tailwind CSS
Animation: Framer Motion
5.Logic: 基于 14 个 ID 代码的计分累加系统。
 数据字典：14 位人格
ID		完整代号 & 称号	
ZOSO		黑魔法通灵老登	
GOLD		中土世界纯爱战神	
LATE		两小时起步的迟到暴君	
GONE		躲避型依恋游吟诗人
JACK		高礼帽宿醉演奏器	
WALL		概念独裁者	
SALT		红发复仇记仇仙人	
PAIN		法兰绒包裹的厌世圣徒	
DOLL		整顿职场的混沌恶女	
DIVA		军训八万人的神性妖姬	
MARS		雌雄同体的外星变色龙	
BEDS		床上的毒舌和平鸽	
BATS		懵懂的吃蝠老汉	
VOID		无政府主义活体中指

6.检定流程：18 道题目 (The 18 Checks)，题目目录的路径：\\wsl.localhost\Ubuntu\home\administrator\RNR_test

计分与逻辑规则 (Scoring Rules)
计分系统：const scores = { ZOSO: 0, GOLD: 0, ... VOID: 0 }
平局处理：if (maxScorePeeps.length > 1) return random(maxScorePeeps)
转场逻辑：在索引 [8] 和 [11] 的题目完成后，触发全屏遮罩动画。

7.测试结果依据得分输出以下内容，文件路径：\\wsl.localhost\Ubuntu\home\administrator\RNR_test