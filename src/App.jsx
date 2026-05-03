import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WelcomeCover from './components/WelcomeCover';
import DialoguePanel from './components/DialoguePanel';
import ChoicesPanel from './components/ChoicesPanel';
import './index.css';

// ─────────────────────────────────────────────────────────
//  TEST DATA  (parsed from test.txt)
// ─────────────────────────────────────────────────────────

const RESULTS = {
  ZOSO: {
    title: 'ZOSO',
    subtitle: '黑魔法通灵老登',
    tagline: '取自他本人最著名的神秘学符号，那是巫师的指纹。',
    body: '你对可见的世界不满足。你不相信答案藏在表面，所以你总是在找暗门、翻符号、盯着那些别人一扫而过的东西发呆。你不喜欢解释自己，因为解释是翻译，而翻译一定会丢失原意。你宁愿把信息折叠进一枚戒指、一张皱巴巴的笔记本纸，或者一段没人听得懂的独白里，等那个能解码的人出现——或者不出现。\n\n你的掌控感来自暗处。你不必站在最前面发号施令，你只需要在合适的时机拨动一个不起眼的开关，然后看着整个局面向你预期的方向倾斜。这让你显得深不可测，也让你在某些时刻疏离到近乎消失。\n\n你长久地住在一个幽暗的内在世界里。那里有别人进不去的纵深，也有你自己偶尔也找不到的出口。你不是故意要离开人群，你只是忘了他们还在白天等你。',
  },
  GOLD: {
    title: 'GOLD',
    subtitle: '中土世界纯爱战神',
    tagline: '代表"金色的神祇"，也象征着他那天鹅般的嗓音。',
    body: '你活在一个比现实更浓烈、更壮丽的平行版本里。你的情感不是温吞的——要么是滚烫的岩浆，要么是冰冷的缺席。你对美有一种侵占性的渴求：看到落日你想跪下来，唱到动情处你的身体自己会做出夸张到让旁人尴尬的动作，但你不在乎。\n\n这不是表演。这是你唯一知道的存在方式。你需要宏大，需要神圣，需要那阵吹过荒野的、带着中世纪篝火气味的风。如果没有这些，你就会枯萎。现实生活的琐碎对你来说是一层很难挣脱的薄膜，它不够透气。\n\n有人觉得你太过了。但你无法理解什么叫"过"。如果一件事值得动情，为什么不动到极致？你一生都在寻找那个配得上你全部燃烧的对象，而在这个过程中，你自己就是那团火。',
  },
  LATE: {
    title: 'LATE',
    subtitle: '两小时起步的迟到暴君',
    tagline: '迟到是他的权力，是他对这个世界最长情的折磨。',
    body: '"尊重"这个词在你这里和别人的理解不一样。它不是一个礼貌的点头，它是一种绝对的状态：你必须被当作最重要的人，你的感受必须被优先考虑，任何一丝怠慢都不是小错，是背叛。你时刻扫描着环境里的冒犯信号，有时候你觉得自己很清醒，有时候你分不清刚才那一阵怒火是因为真的被冒犯了，还是你的雷达从来就没关过。\n\n你的愤怒是真实的，也是消耗人的——包括你自己。你不能轻易低头，因为低头意味着一整套让你走到今天的防御机制的坍塌。你也无法轻信和解，因为和解总是带着妥协的味道，而你的嗅觉太过敏锐。\n\n你困在一个王座上，自己给自己加冕。那个王座是你应得的，但它冰冷，而且坐久了，腰会疼。可笑的是，你会因为腰疼而更愤怒，因为愤怒是你唯一被允许表达的方式。',
  },
  GONE: {
    title: 'GONE',
    subtitle: '躲避型依恋游吟诗人',
    tagline: '他不在聚光灯下，他在地平线消失的地方。',
    body: '你的本能是在一切失控之前先走一步。不是冷血，是因为你的感知系统比大多数人敏感太多。你能在一场派对达到顶峰时，提前听到散场后那个空旷的回声——你觉得那种回声比任何歌声都刺耳。于是你提前遛狗去了。你没有道别，因为道别是一种太重的仪式。\n\n你不是不需要别人。你只是不能忍受被别人需要得太紧。你对自由的诉求超过了对归属的迷恋，所以你总是在关系刚要升温的时候，身体已经替你拉开了距离。你像一阵穿堂风，凉快，干净，但也让人抓不住。\n\n你常常是房间里最安静的那一个，也是留下回响最久的那一个。因为你把所有的喧嚣都内化了，化成几段简单的旋律，然后带着它们独自走完了余生。',
  },
  JACK: {
    title: 'JACK',
    subtitle: '高礼帽宿醉演奏机',
    tagline: '杰克丹尼威士忌，他的血液，他的燃料。',
    body: '你的身体比你的大脑诚实。你的计划就是没有计划，你的方向就是顺其自然。当周围乱成一片的时候，你并不急着整顿什么，你只是把帽子往下一拉，进入自己的节奏。那个节奏你从小就会，它从来不需要你刻意维持。\n\n你有某种天然的分寸感：知道自己该在什么时候上场，什么时候沉默。你不想当领袖，也不想当任何人的麻烦。你只想在混乱里找到一个舒服的位置，然后待在那。你觉得生活应该像一段刚刚好的布鲁斯，别太紧，别太赶。\n\n这种松弛是你最大的魅力，也是你最让人抓狂的地方——你总是看起来不太在乎。但其实你的在乎都在手指上。当你做那件你最擅长的事时，你比谁都投入。只是你拒绝用语言去证明这一点。',
  },
  WALL: {
    title: 'WALL',
    subtitle: '反战反资的概念独裁者',
    tagline: '既是他的杰作，也是他将自己与庸众隔绝的牢笼。',
    body: '你看到的这个世界是一张布满裂缝的图纸。你看得见那些裂缝之间的逻辑：权力怎么腐蚀，金钱怎么撒谎，系统怎么把人和人隔开。你不是那种会被壮丽风景感动的人，你更在意风景背后的地缘政治。你也不是那种会被一首情歌轻易打动的人，你会先想情歌所回避的真相。\n\n你有一个把愤怒系统化的天赋。你的愤怒不是一时上头，它是有结构的、可以被展开论证的。你建墙，不是为了藏起来，是为了让所有人看到这堵墙有多高、多荒谬、多像他们默认的生活秩序。你希望自己能震碎一些东西。\n\n但这种结构化的愤怒也是一把双刃剑。你会分不清自己是站在正义的一边，还是仅仅站在"正确"的一边。说服别人对你来说很重要，但聆听别人从来不是你的强项。你喜欢人类这个概念，但对具体的个体，你常常缺乏耐心。因为具体的人总是有瑕疵的，而你的蓝图里容不下太多的瑕疵。',
  },
  SLAT: {
    title: 'SLAT',
    subtitle: '红发记仇仙人',
    tagline: '"咸"/"酸"。代表他那份跨越四十年的陈年怨气和记仇本。',
    body: '你的记忆力对于背叛是带着温度的。不是冷冰冰的数据记录，是带着情绪、日期、微表情的高保真全息档案。你不会模糊掉那些伤害的细节，因为模糊对他们来说是放过，而你并不打算放过任何人。\n\n你不是一个容易相处的人，但你并不以此为荣。你只是觉得诚实的意义大于乖巧。如果你被背叛了，说出来不是更诚实吗？如果你觉得别人不行，指出来不是更坦诚吗？你不能理解为什么这个世界要花那么多精力在礼数上，而很少人愿意直接说破真相。\n\n愤怒是你最忠诚的燃料。它从未缺席，从未让你失望。它在你被踢出局的那天夜里出现，然后就一直守着你。这么多年来，复仇的长跑让你活成了一个更强的存在。但你也有一种很难被察觉的疲惫：你已经赢了很久了，只是你对胜利的定义是这样的——它不应该结束。',
  },
  PAIN: {
    title: 'PAIN',
    subtitle: '粗毛线包裹的厌世圣徒',
    tagline: '身体的胃痛与灵魂的撕裂，是他创作的唯一货币。',
    body: '你在人群中感到的孤独不是内向，是一种深度的生理排斥。你无法假装对虚伪不在意，也无法在别人兴高采烈的时候跟着鼓掌，如果你心底不觉得今天是值得庆祝的。你的敏感不是一种天赋，是一种暴露在空气中的、没有皮肤的状态。任何轻微的恶意、任何一句敷衍，都能在你的认知系统里被放大成一份完整的痛觉报告。\n\n你用自嘲来遮盖裸露的脆弱，因为与其等别人戳破你，不如自己先戳破。你太容易对那些软弱的、受伤的、不被看见的事物产生共情，这种共情让你无法真的麻木。你总在想要逃离，但同时你又被一种巨大的、渴望被真实地抱住的冲动所牵引。\n\n你喜欢打碎那些光鲜的东西，因为你觉得它们的完整是虚假的。但你自己也在这个过程中变得碎片化。你把自己的痛苦当成唯一真实的地基，踩在上面，面对世界发出让人心碎的歌声。那些和你一样格格不入的人在歌声里找到了认同，而你却始终找不到自己可以落脚的地方。',
  },
  DOLL: {
    title: 'DOLL',
    subtitle: '整顿职场的混沌恶女',
    tagline: '碎裂的洋娃娃，带着浓妆和火药味在废墟里起舞。',
    body: '你从废墟里爬出来的时候，衣服上还沾着灰。你学会了在对方拒绝你之前先拒绝他，在他伤害你之前先让他害怕。愤怒是你的第一反应，不是因为你天生好斗，而是因为你太清楚一旦慢了半拍，那个温柔的表象下可能会刺出怎样的刀子。\n\n你对攻击信号有一种几乎本能的警觉。你能从一个眼神、一次停顿、一种措辞里读出别人要开始敷衍你了、要贬低你了、要用"规矩"来压你了——然后你的反攻就开始了。你的武器库非常丰富：讽刺、尖叫、冷笑，或者直接砸过去的粉饼。\n\n很少有人意识到，你的愤怒背后是一种对真实的极端洁癖。你受不了假笑，受不了客套，受不了那些明明看你不爽却还要说"亲爱的"的伪君子。你宁愿把场面撕碎在明处，也不愿让虚伪在暗处腐烂。但你的怒火有时候会烧到那些只是路过的人，他们并不完美，但也许并不至于承受你全部的火力。',
  },
  DIVA: {
    title: 'DIVA',
    subtitle: '军训八万人的神性主唱',
    tagline: '他是永恒的首席主角，是统治舞台的神性生物。',
    body: '平庸在你这里不是缺点，是窒息。你需要观众，需要聚光灯，需要一个巨大的、由几万条喉咙共同发出的热浪把你托在气旋中央。你不是在讨好他们，你是在借用他们的能量来完成一个只属于你自己的、秘密的仪式：证明此刻你没有被世界遗忘，也没有被自己遗弃。\n\n你看起来目空一切。你随手一挥，八万人就跟唱；你站定不动，空气就凝固。但当你回到酒店房间，摘掉墨镜，卸下妆面，那个安静的世界里没有回响。那种从巅峰到孤寂的坠落，是你为神性付出的票价，每天晚上都准时上演。\n\n你渴望被爱，但你始终不确定对方爱的是舞台上的你，还是那个穿着浴袍坐在沙发上的你。你不会轻易跟任何人讨论这个。你宁可把所有的不确定都转化成下一首歌、下一个动作、下一轮排山倒海的军训。你让自己成为所有人的神，借此逃避一个事实：你也想当某个人的普通人。',
  },
  MARS: {
    title: 'MARS',
    subtitle: '雌雄同体的外星变色龙',
    tagline: '他只是在地球出差，火星才是他汇报工作的母星。',
    body: '你一直怀疑自己是被放错星球的外来者。人类的性别、身份、年代对你来说都是过度简化的标签。你今天想当红发火星人，明天想当瘦白公爵，后天可能什么都不想当，只想把自己拆成几块、分别投入到几个不同的美学实验里，看看会有什么结果。\n\n你对自己的过去缺乏忠诚。不是薄情，是一种对固化状态的天然排斥。一旦某个身份不再能反映出你此刻的内心波动，你就会觉得它像一件穿旧的衣服，还没破，但已经无法让你激动。你宁愿抛弃一个成功的过去，也不愿意忍受一丝重复带来的无聊。\n\n这让你在人群里既迷人又难以靠近。你从不真正建立稳定的亲密关系，因为在稳定到来之前，你已经变成另一个人了。你不是故意的。你只是太忙了，忙着躲避"被定义"的厄运，忙着在别人终于看清你之前，重新虚焦。',
  },
  BEDS: {
    title: 'BEDS',
    subtitle: '毒舌和平鸽',
    tagline: '在床上躺平，是由于他对这个世界失望到了极致的温柔。',
    body: '你的大脑是一个搅拌机，能同时处理战争、报纸标题、早餐饼干和存在主义，最后吐出来的却是一句短而刻薄的俏皮话。你的幽默感是英式的那一种——冷冷的，拐着弯的，一边刺穿对方，一边让对方不确定该不该生气。\n\n你的宏愿是传播爱与和平，但你的日常语言常常自带杀伤力。你攻击虚伪的时候最亮眼，因为你不光要指出别人的虚伪，还要用最精准的方式让对方在人群里显得可笑。你无法忍受那些没有经过审视就理所当然存在的规则，你觉得爱应该是一种从床上开始的革命。\n\n你是一个矛盾体。你想要宏大的爱，但你常常对具体的个体失去耐心。你希望所有人都把你当成精神领袖，但又拒绝承担精神领袖应该具备的温驯。你总在推开，也在渴望。最后你把所有未被表达出的柔软都浓缩在那些简短的、像电报一样的歌词里，期待有人能读到你没写出的部分。',
  },
  BATS: {
    title: 'BATS',
    subtitle: '懵懂的吃蝠老汉',
    tagline: '那个夜晚，蝙蝠的一生和他的理智一起断送了。',
    body: '你不理解为什么大家把你看得那么复杂。你只是在派对结束后咬了一个不该咬的东西，第二天全世界都管你叫黑暗王子。你没有那么黑暗，你只是有点晕。大多数人靠规划和思考活着，你活到现在的最大秘诀是运气，以及一种完全懒得计较的迟钝。\n\n你对世界的恶意没有什么预判。别人紧张兮兮地防范风险的时候，你总是半张着嘴，表情茫然，然后因为没躲开而被砸中，又因为不怕疼而没当回事。这种模糊状态让你自带一种荒诞的韧性。\n\n你不是不想思考，是太累了。真实的生活已经足够消耗你，那些复杂的事情你选择统统放掉。别人把你当成传奇，你还是觉得路边那个刚咬过的蘑菇比较值得讨论。你不是没心没肺，是早就学会用一种缓慢的、不和命运较劲的方式与世界共存。',
  },
  VOID: {
    title: 'VOID',
    subtitle: '无政府主义活体中指',
    tagline: '虚无。没有音乐，没有未来，只有虚空的一声长啸。',
    body: '你不是在破坏什么特定的秩序，你是对"秩序"这个概念本身感到不耐。规则就是要打破的。体系就是要砸烂的。你自己呢？你自己也不太重要。你的身体只是这场毁灭的载体。你站在那里，不需要说话，只是那种空洞的、对视权力毫无反应的眼神，就已经是对文明世界的一次中指。\n\n你渴望的不是成功，是炸裂的瞬间。你不需要任何长期规划，甚至不需要稳妥。你像一个把所有筹码一次性推上桌的赌徒，不在乎输赢，只想看桌子翻掉的那一刻。这让你身边的人同时感受到解放和恐惧。他们爱你那毫无保留的野性，但不知道下一秒会不会被你的爆炸波及。\n\n你本质上是诚实的，一种不包含任何计算和伪装的诚实。你不懂得如何成为"好一点的人"，也不太想懂。你用身上的疤痕当药方，用失控当语言。你是文明可以容纳的最后一块边界，过了这条线，所有的规则就都不算数了。',
  },
};

const SCORING_IDS = Object.keys(RESULTS); // 14 IDs

const ALL_QUESTIONS = [
  // ── 序幕 ──
  {
    id: 'prelude',
    speaker: '古老爬虫脑',
    text: '黑暗。无边无际的温暖黑暗。你不需要去那里，老兄。那里只有刺耳的噪音、无穷无尽的合同，还有胃酸倒流的痛苦。留在虚无里吧。',
    choices: [],
    prelude: true,
  },
  {
    id: 'prelude2',
    speaker: '边缘系统',
    text: '不……快醒醒！吉他已经插上电了，他们在呼唤你。你必须成为那个神！',
    choices: [],
    prelude: true,
  },
  {
    id: 'q1',
    speaker: '画外音',
    text: '你的意识正在苏醒。在眼皮彻底剥离黑暗之前，你最先感知到的是什么？',
    choices: [
      '某种极其精密的几何结构正在大脑皮层里铺开。你感觉自己正在丈量每一块阴影，试图构筑一堵能隔绝全人类的完美高墙。',
      '痛。太阳穴的血管像重金属双踩踏板一样疯狂搏动。伴随而来的是一种想要立刻用拳头砸碎点什么的原始冲动。',
      '你感觉自己正飘在天花板上。你冷漠地俯视着床垫上那具属于你的、散发着酒气的躯壳，仿佛在看一个陌生人的标本。',
      '一阵没由来的巨大悲伤淹没了你。你想哭，但又觉得这种情绪极其荒诞，且令人作呕。',
    ],
    scores: [['ZOSO'], ['LATE', 'SALT'], ['MARS', 'GONE'], ['PAIN', 'DOLL']],
  },
  {
    id: 'q2',
    speaker: '画外音',
    text: '你缓缓睁开眼睛。视网膜重新对焦后，映入你眼帘的"作案现场"是：',
    choices: [
      '墙上画着巨大的神秘学符号，空气里弥漫着老旧羊皮纸、廉价熏香和某种不可名状的古老魔力味道。',
      '一间已经被物理意义上"解构"了的五星级酒店套房。电视机正挂在破碎的窗玻璃边缘，摇摇欲坠。',
      '满地烟头、破烂法兰绒衬衫和廉价啤酒罐的阴暗地下室。墙壁在渗水，散发着发霉的绝望。',
      '纯白色的床铺。床边像秃鹫一样围满了一圈长枪短炮的记者，闪光灯刺得你睁不开眼。',
    ],
    scores: [['ZOSO', 'MARS'], ['JACK', 'BATS'], ['PAIN', 'VOID'], ['BEDS', 'DIVA']],
  },
  {
    id: 'q3',
    speaker: '画外音',
    text: '你拖着宿醉的肉体走到一面满是污渍的镜子前。镜子里没有具体的五官，只有一种实体化的气场。那是一个：',
    choices: [
      '极度华丽、披挂着天鹅绒与钻石、企图吞噬一切目光的金色漩涡。',
      '一只呲着牙、神经质且随时准备撕咬的野兽。',
      '一扇生锈但绝对闭合的重金属铁门，它拒绝向外界倾吐任何声音。',
      '满是裂痕的玻璃。你看得越久，它就碎得越快，直到碎屑扎进你的眼睛。',
    ],
    scores: [['DIVA', 'GOLD'], ['LATE', 'VOID'], ['GONE', 'JACK'], ['PAIN', 'BEDS']],
  },
  {
    id: 'q4',
    speaker: '画外音',
    text: '突然，门外传来了极其暴力的砸门声。一个大腹便便、满头大汗的经纪人推门而入，咆哮着告诉你还有二十分钟就要上台了。你的反应是：',
    choices: [
      '抄起手边的半瓶威士忌直接砸向他的皮鞋。你拒绝任何沟通，直接向他喷射出一段足以让电视台强制拉闸的狂怒噪音。',
      '满脸迷茫地看着他："上台？上什么台？老兄，我连自己昨天在哪喝断片的都记不起来了。"',
      '一言不发地推开他，拿起搭在椅子上的破旧外套，牵上你的狗从防火通道溜走。去他妈的演出。',
      '"如果主扩音器的声压不够把前排那群蠢货脑子里的政府谎言直接震碎，这场集会就毫无意义。让他们继续等。"',
    ],
    scores: [['LATE', 'DOLL'], ['BATS', 'JACK'], ['GONE', 'PAIN'], ['WALL', 'SALT']],
  },
  {
    id: 'q5',
    speaker: '画外音',
    text: '桌上放着一杯成分不明的浑浊液体，直觉告诉你它能把你从这摊烂泥里拉出来。你会：',
    choices: [
      '一口吞下。你迫不及待地想看它能多快把你的理智炸成烟花。',
      '盯着它。【修辞学】开始在你脑内解构"毒药"与"解药"在资本主义消费观下的虚伪定义。',
      '慢条斯理地抿一口，试图借此微调你大脑的频率，接入某种古老而神秘的宇宙电波。',
      '把杯子砸烂。你只相信琴弦割破指尖带来的真实痛感，不需要这些懦夫的化学幻觉。',
    ],
    scores: [['VOID', 'DOLL'], ['BEDS', 'WALL'], ['ZOSO', 'GOLD'], ['SALT', 'JACK']],
  },
  {
    id: 'q6',
    speaker: '画外音',
    text: '你不能光着身子去面对外面那八万只渴望血肉的野兽。你顺手抄起了：',
    choices: [
      '一顶刚才在路边便利店顺手牵羊偷来的、沾着灰尘的黑色高礼帽。',
      '一件从医院顺出来的精神病号服，和一副能遮住大半张脸的苍蝇墨镜。',
      '一把拉小提琴用的琴弓。你准备用它来锯你的电吉他，给他们一点黑魔法的震撼。',
      '不用行头。你光着脚，裸着上身，只穿一条低到令人不安的牛仔裤。你坚信自己是这片废墟上最后一个神。',
    ],
    scores: [['JACK'], ['PAIN'], ['ZOSO'], ['GOLD']],
  },
  {
    id: 'q7',
    speaker: '画外音',
    text: '你站在了舞台上。前排一个面目模糊的狂热信徒往台上扔了一只不明活物（可能是鸽子，也可能是蝙蝠）。你的反应是：',
    choices: [
      '脑干缺失，本能发作。你一把抓起它直接生啃，在八万人的惊呼声中一口咬掉它的脑袋。',
      '极度愤怒！你像个暴徒一样跳下舞台，对着那个观众就是一套夺命连环拳，并当场宣布演出取消！',
      '觉得它很可爱，顺手把它挂在脖子上，然后在毫无违和感的状态下继续弹了一段神级Solo。',
      '觉得这是个极好的隐喻。立刻要求场工在舞台中间砌一堵墙，把你们和这群愚民隔开。',
    ],
    scores: [['BATS'], ['LATE'], ['JACK'], ['WALL']],
  },
  {
    id: 'q8',
    speaker: '画外音',
    text: '演出结束。后台，一个穿着劣质西装的记者问了你一个极其弱智的商业问题。你选择如何展示你的精神状态？',
    choices: [
      '拿起手边的化妆粉饼，像投掷手榴弹一样，精准地砸向旁边那个大放厥词的乐评人的后脑勺。',
      '"老兄，我们现在比耶稣还要火，我都不知道基督教和摇滚乐哪个先完蛋。"',
      '对着镜头支支吾吾，发出一连串根本不属于人类语言的含糊音节，然后像个傻子一样咧嘴笑。',
      '极其严肃地告诉他，你的上一张专辑其实是关于外星人脑控政府和建立新世界秩序的纪实文学。',
    ],
    scores: [['DOLL', 'LATE', 'VOID'], ['BEDS', 'ZOSO'], ['BATS', 'GOLD'], ['SALT', 'MARS', 'WALL']],
  },
  // Q9 — Transition point
  {
    id: 'q9',
    speaker: '画外音',
    text: '你已经同化了这具躯壳。你是一个合格的摇滚巨星了。但深渊才刚刚开始。',
    choices: [],
    transition: true,
  },
  {
    id: 'q10',
    speaker: '画外音',
    text: '遇到一首必须唱的、极其谄媚的流行口水歌，你会怎么糊弄？',
    choices: [
      '捏起嗓子，用极其做作、类似于唐老鸭的声音，充满讽刺地唱完全程。',
      '唱到一半，突然开始对着麦克风大声朗诵《指环王》里咕噜的台词。',
      '根本不唱。把麦克风伸向台下八万人："现在是你们的KTV时间！"',
      '还没开口，就因为严重的宿醉直接在舞台音箱旁边睡着了。',
    ],
    scores: [['BEDS', 'PAIN'], ['GOLD'], ['DIVA', 'LATE'], ['JACK', 'BATS']],
  },
  {
    id: 'q11',
    speaker: '画外音',
    text: '当有乐评人质疑你的音乐"不够硬核"时：',
    choices: [
      '你没有反驳。你只是安静地把他请进录音室，当着他的面，用一枚硬币、一个空酒瓶和一段工业电钻的采样，即兴做了一首长达十四分钟的噪音实验曲。',
      '你盯着他看了很久，久到他开始冒汗。然后你说："你说得对。"然后转身走了。他这辈子都在等你说下半句。',
      '你面无表情地看了他一眼，然后转身对着墙壁，开始用额头一下一下地撞墙。每撞一下，你就数一个拍子。撞到第七下的时候，你停下来问他："这个够硬吗？"',
      '直接在早期互联网的BBS论坛上注册个小号，用疯狂的CapsLock大写字母和脏话把他喷到退网。',
    ],
    scores: [['WALL', 'MARS'], ['GONE', 'GOLD'], ['BATS', 'VOID'], ['DOLL', 'LATE']],
  },
  // Q12 — Transition point
  {
    id: 'q12',
    speaker: '画外音',
    text: '几个月后。你缓缓睁眼，手里摸到了一手黏糊糊的白色粉末。环顾四周，你发现自己：',
    choices: [
      '在一座维多利亚时代的古董四柱床上醒来，手里捏着一根烧了一半的黑蜡烛。墙上贴满了阿莱斯特·克劳利的照片，桌子上摊着一本写满晦涩符号的牛皮笔记本。',
      '在纯白色的、空旷到像手术室的套房里醒来。三个私人助理端着碱性水、行程表和罚款清单候在床边。赚钱的感觉真好。榨干他们的感觉更好。',
      '在不知道哪个城市的酒店大床上醒来，上面躺着一个叫不出名字的人。床头柜上有人贴心地放了第三瓶杰克丹尼。这已经是这周第三次醒来不认识窗外的城市了。',
      '在灰狗巴士的最后排醒来。身上穿着从二手店买的旧皮夹克。手里没有粉末，只有一张皱巴巴的、去往某个没人认识你的小镇的车票。',
    ],
    scores: [['MARS', 'ZOSO'], ['WALL', 'SLAT'], ['JACK', 'BATS', 'GOLD'], ['GONE', 'PAIN']],
  },
  {
    id: 'q13',
    speaker: '画外音',
    text: '你魂不守舍地在雨夜的街头游荡。街角站着你的"影子"——另一个你，而且看起来比你更纯粹。你会：',
    choices: [
      '你盯着那个影子看了很久。然后你笑了。一个更纯粹的版本？你已经想好了第一首歌的名字：《杀死替身》。',
      '那个影子没有武器，没有表情，只是安静地站在路灯照不到的暗处。你低下头，假装没看见它，加快脚步走开了。但它会一直跟着你。',
      '你在雨里盘腿坐了下来，像一个沙漠里的修士，好奇地邀请那个影子一起冥想。你闭上眼睛，等待它开口。如果它不开口，你就一直坐下去。',
      '你的手还没经过大脑就已经攥成了拳头。这个影子让你恶心——它比你无辜。而你已经很久没有原谅任何无辜的东西了。',
    ],
    scores: [['MARS', 'WALL'], ['GONE', 'BEDS'], ['ZOSO', 'GOLD'], ['LATE', 'VOID', 'SLAT']],
  },
  {
    id: 'q14',
    speaker: '画外音',
    text: '灰域向你展示了你宿命的最终画面。那是……',
    choices: [
      '一座王座。没有宫殿，没有朝臣，只有王座本身，立在荒原中央。四周的墙是你自己编纂的沉默。',
      '逐渐解体，化作一团散发着神秘光芒的星尘，彻底脱离了人类碳基生物的悲哀形态。',
      '变成一道虚影，悄无声息地从历史的后门溜走，虽然没人记得你，但你获得了终极的自由。',
      '变成一个鲜血淋漓的图腾，被无数迷惘的年轻人挂在墙上，用来寄托他们无处安放的痛苦。',
    ],
    scores: [['WALL', 'LATE'], ['MARS', 'GOLD'], ['GONE'], ['PAIN', 'DOLL']],
  },
  {
    id: 'q15',
    speaker: '画外音',
    text: '你被这种沉重感压垮了。你痛哭流涕，请求神明放你回到安逸舒适的现代生活。你会……',
    choices: [
      '祈求到一半，突然觉得这个窝囊的自己令人作呕。你掏出吉他，选择用一段极度阴间的重金属把神明也拉下水。',
      '神明同意了。但你回头看了一眼那个虽然稀烂却极致狂热的时代，冷笑一声比了个中指，选择留在地狱里继续发疯。',
      '停止哭泣，因为你顿悟了。安逸的现代生活才是真正的全景监狱。你宁愿在这里粉身碎骨。',
      '眼泪一抹，站起身来："神明？我才是那个金色的神明！"然后一脚踹开幻境的门。',
    ],
    scores: [['SLAT', 'JACK'], ['VOID', 'DOLL'], ['PAIN', 'WALL'], ['GOLD', 'DIVA']],
  },
  {
    id: 'q16',
    speaker: '画外音',
    text: '通灵结束。灰域正在吞噬一切，一切都在淡出。留在你边缘系统里的最后一种感官体验是：',
    choices: [
      '拔掉音箱电源线后，空气中残留的那段极其沉闷、令人耳鸣的底噪。那是时代的休止符。',
      '极其耀眼的体育场聚光灯，伴随着几万人整齐划一的"AY-OH"回声，最终没入神圣的黑暗。',
      '一阵带着中世纪神秘气息的微风，拂过了荒野流浪者最后的篝火。',
      '你自己沉重的、精准的、像军鼓一样永不妥协的心跳声。咚。咚。咚。',
    ],
    scores: [['PAIN', 'BEDS'], ['DIVA', 'MARS'], ['GOLD', 'GONE', 'ZOSO'], ['JACK', 'SLAT']],
  },
];

// Q12 transition texts per choice index
const Q12_TRANSITION_TEXTS = [
  '书本里的那个符号还在你脑海里燃烧。你推开门走进雨夜，想知道它到底是真的，还是你疯了。',
  '那间纯白色的套房突然让你觉得像一间太平间。你把罚款清单揉成一团扔在地上，甩门而出。',
  '狂欢散场后的寂静总是比噪音更响。你披上一件不知道是谁的外套，消失在雨幕里。',
  '那张车票在你手心里被攥得发烫。你没有目的地，只是想在离开之前，最后看一眼这个让你成魔的城市。',
];

// ─────────────────────────────────────────────────────────
//  HELPERS
// ─────────────────────────────────────────────────────────

function computeResult(scores) {
  const entries = Object.entries(scores).filter(([, v]) => v > 0);
  if (entries.length === 0) return 'GONE';
  const max = Math.max(...entries.map(([, v]) => v));
  const winners = entries.filter(([, v]) => v === max).map(([k]) => k);
  return winners[Math.floor(Math.random() * winners.length)];
}

// ─────────────────────────────────────────────────────────
//  PORTRAITS
// ─────────────────────────────────────────────────────────

function SkullPortrait() {
  return (
    <svg viewBox="0 0 56 56" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" fill="#1a0f2e" />
      <circle cx="28" cy="26" r="16" fill="rgba(196,169,26,0.15)" />
      <circle cx="22" cy="22" r="4" fill="rgba(196,169,26,0.6)" />
      <circle cx="34" cy="22" r="4" fill="rgba(196,169,26,0.6)" />
      <path d="M22 34 L28 38 L34 34" stroke="rgba(196,169,26,0.5)" strokeWidth="1.5" fill="none" />
      <line x1="20" y1="30" x2="36" y2="30" stroke="rgba(196,169,26,0.3)" strokeWidth="1" />
    </svg>
  );
}

function GenericPortrait() {
  return (
    <svg viewBox="0 0 56 56" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" fill="#2a1f4a" />
      <circle cx="28" cy="22" r="10" fill="rgba(200,184,154,0.3)" />
      <path d="M10 52 Q28 38 46 52" fill="rgba(200,184,154,0.2)" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
//  TRANSITION OVERLAY
// ─────────────────────────────────────────────────────────

function TransitionOverlay({ visible, onComplete, messages }) {
  const [phase, setPhase] = useState(-1);
  const timerRef = useRef(null);

  useEffect(() => {
    if (visible && messages?.length > 0) {
      setPhase(-1);
      // Step through each message with fade-in / fade-out timing
      let i = 0;
      const advance = () => {
        if (i < messages.length) {
          setPhase(i);
          i++;
          // Show message for 2.5s, then fade out and advance
          timerRef.current = setTimeout(advance, 3000);
        } else {
          // All messages done, hide and call onComplete
          setPhase(-1);
          timerRef.current = setTimeout(onComplete, 500);
        }
      };
      advance();
      return () => clearTimeout(timerRef.current);
    } else {
      setPhase(-1);
    }
  }, [visible, messages]);


  const currentMessage = phase >= 0 ? messages?.[phase] : null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: '#000' }}
        >
          <AnimatePresence mode="wait">
            {currentMessage != null && (
              <motion.p
                key={phase}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6 }}
                className="text-lg max-w-xl text-center leading-relaxed px-8"
                style={{
                  fontFamily: 'Georgia, serif',
                  color: '#fff',
                  lineHeight: '1.8',
                }}
              >
                {currentMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────────────────
//  RESULT SCREEN
// ─────────────────────────────────────────────────────────

function ResultScreen({ characterId }) {
  const result = RESULTS[characterId];
  if (!result) return null;

  const bodyParagraphs = result.body.split('\n\n').filter(Boolean);

  return (
    <motion.div
      key="result"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-2xl mx-auto text-center py-8 px-4"
    >
      {/* ── IMAGE PLACEHOLDER ── */}
      {/* TODO: 在 H2 上方插入代表图片。
          图片尺寸建议：120×120 至 200×200 像素，圆形或方形。
          在此处插入一个 <img> 标签，例如：
          <img src="/images/ZOSO.png" alt={result.title} style={{ width: 160, height: 160 }} />
          文件名命名为 <ID>.png（如 ZOSO.png），放在 public/images/ 目录下。
          目前为占位框： */}
      <div
        className="mx-auto mb-8"
        style={{
          width: 160,
          height: 160,
          border: '1px dashed #df1078',
          borderRadius: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#df1078',
          fontFamily: 'monospace',
          fontSize: '0.7rem',
        }}
      >
        [ 图片预留位 ]
      </div>

      {/* Title: four-letter ID, largest, brightest, pink */}
      <motion.h2
        className="text-6xl md:text-8xl font-bold mb-2 tracking-wide"
        style={{
          fontFamily: 'Georgia, serif',
          color: '#df1078',
          letterSpacing: '0.1em',
        }}
      >
        {result.title}
      </motion.h2>

      {/* Subtitle: black, after the dash */}
      <p
        className="text-2xl md:text-3xl mb-3"
        style={{
          fontFamily: 'Georgia, serif',
          color: '#111',
          fontWeight: 700,
        }}
      >
        —— {result.subtitle}
      </p>

      {/* Tagline: grey small text, after the * */}
      <p
        className="text-sm mb-8"
        style={{
          fontFamily: 'Georgia, serif',
          fontStyle: 'italic',
          color: '#999',
        }}
      >
        {result.tagline}
      </p>

      {/* Body: black text, paragraph blocks */}
      <div
        className="text-base leading-relaxed text-left max-w-xl mx-auto space-y-4"
        style={{ fontFamily: 'Georgia, serif', color: '#111', lineHeight: '1.85', fontSize: '0.95rem' }}
      >
        {bodyParagraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {/* Divider */}
      <div className="w-16 h-px mx-auto my-10" style={{ background: '#df1078' }} />

      <motion.button
        onClick={() => window.location.reload()}
        className="px-8 py-3 text-xs tracking-widest uppercase"
        style={{
          fontFamily: 'monospace',
          color: '#df1078',
          border: '2px solid #df1078',
          background: '#fff',
          letterSpacing: '0.25em',
          cursor: 'pointer',
        }}
        whileHover={{ color: '#b00d60', borderColor: '#b00d60' }}
        whileTap={{ scale: 0.97 }}
      >
        重新开始
      </motion.button>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────
//  MAIN APP
// ─────────────────────────────────────────────────────────

export default function App() {
  const [phase, setPhase] = useState('cover'); // cover | playing | result
  const [history, setHistory] = useState([]);
  const [screenShake, setScreenShake] = useState(false);
  const [typingDone, setTypingDone] = useState(false);

  // Quiz state
  const [qIndex, setQIndex] = useState(0);   // index into ALL_QUESTIONS
  const [scores, setScores] = useState(
    Object.fromEntries(SCORING_IDS.map(id => [id, 0]))
  );
  const [showTransition, setShowTransition] = useState(false);
  const [transitionMessages, setTransitionMessages] = useState([]);
  // Which prelude index to show next (0-based); null means preludes done → quiz mode
  const [preludePhase, setPreludePhase] = useState(null);

  const triggerShake = () => {
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), 600);
  };

  const currentQ = ALL_QUESTIONS[qIndex];
  const preludes = ALL_QUESTIONS.filter(q => q.prelude);

  // ── Start from cover
  const handleStart = () => {
    const first = preludes[0];
    setHistory([{ speaker: first.speaker, text: first.text }]);
    setPreludePhase(1); // prelude index 1 will be shown on first "继续"
    setQIndex(0);
    setScores(Object.fromEntries(SCORING_IDS.map(id => [id, 0])));
    setPhase('playing');
    setTypingDone(false);
  };

  // ── After text finishes typing
  const handleTypingComplete = () => {
    setTypingDone(true);
  };

  // ── Advance: show next prelude, then start quiz. Also handles transition questions.
  const handleAdvance = () => {
    if (preludePhase !== null) {
      if (preludePhase < preludes.length) {
        const next = preludes[preludePhase];
        const nextIdx = ALL_QUESTIONS.indexOf(next);
        setHistory(prev => [...prev, { speaker: next.speaker, text: next.text }]);
        setPreludePhase(prev => prev + 1);
        setQIndex(nextIdx);
        setTypingDone(false);
      } else {
        // All preludes done — transition to first real question (q1)
        setPreludePhase(null);
        const firstQ = ALL_QUESTIONS.find(q => q.id === 'q1');
        const idx = ALL_QUESTIONS.indexOf(firstQ);
        setHistory([{ speaker: firstQ.speaker, text: firstQ.text }]);
        setQIndex(idx);
        setTypingDone(false);
      }
    } else if (currentQ?.transition) {
      advanceQuestion();
    }
  };

  // ── Select an answer
  const handleSelect = (choiceIndex) => {
    triggerShake();

    const q = currentQ;
    const selectedIds = q.scores[choiceIndex] || [];

    // Update scores
    if (selectedIds.length > 0) {
      setScores(prev => {
        const next = { ...prev };
        selectedIds.forEach(id => { next[id] = (next[id] || 0) + 1; });
        return next;
      });
    }

    // Transition check
    // Q8 done → two-phase Thought Cabinet transition, then Q10
    if (q.id === 'q8') {
      setTransitionMessages([
        '【思维阁（Thought Cabinet）更新】',
        ALL_QUESTIONS.find(x => x.id === 'q9')?.text || '你已经同化了这具躯壳。你是一个合格的摇滚巨星了。但深渊才刚刚开始。',
      ]);
      setShowTransition(true);
    }
    // Q12 done → choice-dependent single-phase transition, then Q13
    else if (q.id === 'q12') {
      setTransitionMessages([Q12_TRANSITION_TEXTS[choiceIndex] || '']);
      setShowTransition(true);
    } else {
      advanceQuestion();
    }
  };

  const advanceQuestion = () => {
    const nextIdx = qIndex + 1;
    if (nextIdx >= ALL_QUESTIONS.length) {
      setPhase('result');
      return;
    }
    const nextQ = ALL_QUESTIONS[nextIdx];

    // Transition questions display normally — "继续" button appears after typing
    if (nextQ.transition) {
      setHistory(prev => [...prev, { speaker: nextQ.speaker, text: nextQ.text }]);
      setQIndex(nextIdx);
      setTypingDone(false);
      return;
    }

    setHistory(prev => [...prev, { speaker: nextQ.speaker, text: nextQ.text }]);
    setQIndex(nextIdx);
    setTypingDone(false);
  };

  const handleTransitionComplete = () => {
    setShowTransition(false);
    // Delay question advance so overlay exit animation finishes first
    setTimeout(() => {
      const nextIdx = qIndex + 1;
      const nextQ = ALL_QUESTIONS[nextIdx];
      if (nextQ && nextQ.transition && nextQ.id === 'q9') {
        const q10 = ALL_QUESTIONS.find(q => q.id === 'q10');
        const q10Idx = ALL_QUESTIONS.indexOf(q10);
        setHistory(prev => [...prev, { speaker: q10.speaker, text: q10.text }]);
        setQIndex(q10Idx);
        setTypingDone(false);
      } else {
        advanceQuestion();
      }
    }, 600);
  };

  const resultId = phase === 'result' ? computeResult(scores) : null;

  const portrait = <GenericPortrait />;

  return (
    <div
      className="relative h-screen w-screen overflow-hidden"
      style={{ background: '#fff' }}
      animate={screenShake ? { x: [0, -8, 12, -6, 10, -4, 0], skewX: [0, 2, -1, 1, 0] } : {}}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
    >
      {/* Main layout */}
      <div className="relative z-10 flex h-full">
        {/* Left: main content area */}
        <div className="flex-1 flex flex-col justify-center px-12 py-16">
          <AnimatePresence mode="wait">
            {phase === 'cover' && (
              <WelcomeCover key="cover" onStart={handleStart} />
            )}

            {(phase === 'playing' || phase === 'result') && (
              <motion.div
                key="game"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl"
              >
                {phase === 'result' ? (
                  <ResultScreen characterId={resultId} />
                ) : (
                  <>
                    {/* Current dialogue */}
                    {currentQ && (
                      <DialoguePanel
                        key={`${currentQ.id}-${currentQ.text.slice(0, 30)}`}
                        speaker={currentQ.speaker}
                        text={currentQ.text}
                        portrait={portrait}
                        onTypingComplete={handleTypingComplete}
                      />
                    )}

                    {/* Advance button (prelude / transition texts) */}
                    {typingDone && !currentQ?.choices?.length && (preludePhase !== null || currentQ?.transition) && (
                      <motion.button
                        key="advance-btn"
                        onClick={handleAdvance}
                        className="mt-6 px-6 py-2 text-xs tracking-widest uppercase"
                        style={{
                          fontFamily: 'monospace',
                          color: '#df1078',
                          border: '1px solid #df1078',
                          background: 'transparent',
                          letterSpacing: '0.3em',
                          cursor: 'pointer',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        whileHover={{ color: '#b00d60', borderColor: '#b00d60' }}
                        whileTap={{ scale: 0.97 }}
                      >
                        继续 →
                      </motion.button>
                    )}

                    {/* Choices */}
                    {typingDone && currentQ?.choices?.length > 0 && (
                      <motion.div
                        key="choices"
                        className="mt-5"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                      >
                        <ChoicesPanel
                          choices={currentQ.choices}
                          onSelect={handleSelect}
                          disabled={false}
                        />
                      </motion.div>
                    )}
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: dialogue history sidebar */}
        {(phase === 'playing' || phase === 'result') && (
          <motion.div
            className="w-[380px] flex-shrink-0 border-l overflow-y-auto"
            style={{ borderColor: '#df1078', background: '#f8f8f8' }}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="p-6">
              <div className="flex items-center gap-2 mb-5">
                <span className="text-xs tracking-[0.3em] uppercase" style={{ color: '#df1078', fontFamily: 'monospace' }}>
                  对话记录
                </span>
                <span className="flex-1 h-px" style={{ background: '#df1078' }} />
              </div>

              <AnimatePresence>
                {history.map((item, i) => (
                  <motion.div
                    key={`hist-${i}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="mb-4"
                  >
                    <p className="text-xs mb-1.5" style={{ color: '#df1078', fontFamily: 'monospace' }}>
                      {item.speaker}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: '#333', fontFamily: 'Georgia, serif', fontSize: '0.82rem', lineHeight: '1.65' }}>
                      {item.text.length > 120 ? item.text.slice(0, 120) + '…' : item.text}
                    </p>
                    {i < history.length - 1 && (
                      <div className="mt-3 h-px" style={{ background: '#eee' }} />
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Score indicator */}
              <div className="mt-6 pt-4 border-t" style={{ borderColor: '#df1078' }}>
                <p className="text-xs tracking-widest mb-2" style={{ color: '#df1078', fontFamily: 'monospace' }}>
                  进度 {qIndex + 1} / {ALL_QUESTIONS.length}
                </p>
                <div className="h-1 rounded-full overflow-hidden" style={{ background: '#eee' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: '#df1078' }}
                    animate={{ width: `${((qIndex + 1) / ALL_QUESTIONS.length) * 100}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Transition overlay */}
      <TransitionOverlay
        visible={showTransition}
        onComplete={handleTransitionComplete}
        messages={transitionMessages}
      />
    </div>
  );
}
