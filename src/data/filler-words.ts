export interface FillerCategory {
  id: string;
  title: { en: string; zh: string };
  description: string;
  items: { word: string; ipa: string; usage: string; example: string; exampleZh: string }[];
}

export const fillerCategories: FillerCategory[] = [
  {
    id: 'thinking-fillers',
    title: { en: 'Thinking & Pausing', zh: '思考时的填充词' },
    description: '当你需要时间思考，但不想尴尬地沉默时，用这些词。它们让你的英文听起来自然而不是卡住了。',
    items: [
      { word: 'Well...', ipa: 'wel', usage: '开始回答一个需要思考的问题时', example: "Well... I've never really thought about it that way before.", exampleZh: '嗯……我以前从来没这么想过。' },
      { word: 'You know...', ipa: 'jə nəʊ', usage: '解释事情时，让听者跟上你的思路', example: 'It was, you know, one of those days where nothing goes right.', exampleZh: '就是，你懂的，那种什么都不顺的日子。' },
      { word: 'I mean...', ipa: 'aɪ miːn', usage: '想要重新措辞或进一步解释', example: "It's pretty challenging. I mean, it's not impossible, but it takes time.", exampleZh: '挺有挑战的，我是说，不是不可能，但需要时间。' },
      { word: 'Like...', ipa: 'laɪk', usage: '口语中极度常用，引出例子或大致描述', example: "She's, like, one of the smartest people I've ever met.", exampleZh: '她就是那种，怎么说，我见过最聪明的人之一。' },
      { word: 'Let me think...', ipa: 'let miː θɪŋk', usage: '需要明显停顿思考时', example: "Let me think... when did I last see that movie? Maybe two years ago?", exampleZh: '让我想想……我上次看那部电影是什么时候？大概两年前？' },
      { word: "How shall I put it...", ipa: 'haʊ ʃæl aɪ pʊt ɪt', usage: '在找一个合适的方式表达时', example: "How shall I put it... the experience was both exciting and terrifying at the same time.", exampleZh: '该怎么说呢……那种体验既让人兴奋又让人害怕。' },
      { word: 'Sort of / Kind of', ipa: 'sɔːt əv / kaɪnd əv', usage: '不太确定、大概描述时', example: "I'm kind of in the middle — not an introvert, not an extrovert.", exampleZh: '我大概在中间——不内向也不外向。' },
    ],
  },
  {
    id: 'agreement',
    title: { en: 'Agreeing & Reacting', zh: '表示同意和回应' },
    description: '这些短词组让你在对话中显得在认真听 —— 英语对话需要大量的反馈声。',
    items: [
      { word: 'Right!', ipa: 'raɪt', usage: '同意对方说得很对', example: '"The traffic was terrible today." "Right! It took me an hour to get here."', exampleZh: '"今天交通太糟糕了。""就是啊！我花了一小时才到。"' },
      { word: 'Exactly!', ipa: 'ɪɡˈzæktli', usage: '对方完全说中了你心里想的', example: '"So you think we should wait?" "Exactly! No point rushing it."', exampleZh: '"所以你觉得我们应该等等？""正是！没必要急。"' },
      { word: 'Totally!', ipa: 'ˈtəʊtəli', usage: '非常同意（年轻人常用）', example: '"This song is amazing." "Totally! I\'ve had it on repeat all week."', exampleZh: '"这首歌太好听了。""绝对的！我循环了一整周。"' },
      { word: 'I know, right?', ipa: 'aɪ nəʊ raɪt', usage: '强烈同感', example: '"Why is Monday already here?" "I know, right? The weekend went by way too fast."', exampleZh: '"为什么已经是周一了？""就是说啊！周末过太快了。"' },
      { word: 'No way!', ipa: 'nəʊ weɪ', usage: '表示惊讶、不敢相信', example: '"I got the job!" "No way! That\'s amazing! Congratulations!"', exampleZh: '"我拿到那份工作了！""不会吧！太棒了！恭喜！"' },
      { word: 'That makes sense.', ipa: 'ðæt meɪks sens', usage: '理解并同意对方的逻辑', example: '"I wake up early because the morning is the only quiet time I get." "Ah, that makes sense."', exampleZh: '"我早起是因为只有早晨才安静。""啊，说得通。"' },
      { word: 'Fair enough.', ipa: 'feər ɪˈnʌf', usage: '不完全同意但接受对方的观点', example: '"I just don\'t like horror movies — they stress me out." "Fair enough. Let\'s watch something else."', exampleZh: '"我就是不喜欢恐怖片——让我焦虑。""好吧，理解。我们看别的。"' },
    ],
  },
  {
    id: 'transitions',
    title: { en: 'Transitioning Between Topics', zh: '话题过渡' },
    description: '自然地把对话引导到新话题，而不是生硬地切换。这是英语对话流利度的关键。',
    items: [
      { word: 'Speaking of which...', ipa: 'ˈspiːkɪŋ əv wɪtʃ', usage: '从对方的话中抓一个点来引入新话题', example: '"I just got back from Tokyo." "Speaking of which, have you tried that new Japanese restaurant?"', exampleZh: '"我刚从东京回来。"说到这个，你试过那家新开的日本餐厅吗？"' },
      { word: 'By the way...', ipa: 'baɪ ðə weɪ', usage: '顺便提一件事（最常用的话题切换词）', example: "By the way, did you hear about the new policy change at work?", exampleZh: '对了，你听说公司的新政策变化了吗？' },
      { word: 'That reminds me...', ipa: 'ðæt rɪˈmaɪndz miː', usage: '对方说的让你想起了另一件事', example: "That reminds me — I need to book my flight for next month.", exampleZh: '这倒提醒了我——我需要订下个月的机票。' },
      { word: 'Anyway...', ipa: 'ˈeniweɪ', usage: '结束当前话题，回到正题或开启新话题', example: "Anyway, we should probably get going. It's getting late.", exampleZh: '总之，我们可能该走了，天晚了。' },
      { word: 'On a different note...', ipa: 'ɒn ə ˈdɪfrənt nəʊt', usage: '明确切换到一个完全不相关的话题', example: "On a different note, have you started watching that new series on Netflix?", exampleZh: '换个话题，你开始看Netflix上那部新剧了吗？' },
      { word: 'So, what about...', ipa: 'səʊ wɒt əˈbaʊt', usage: '把话题抛给对方或引入新话题', example: "So, what about your trip? How was Thailand?", exampleZh: '对了，你的旅行呢？泰国怎么样？' },
    ],
  },
  {
    id: 'softening',
    title: { en: 'Softeners & Politeness', zh: '软化语气 & 礼貌表达' },
    description: '中文里我们说"可能"、"也许"、"有点"来让语气不显得生硬。英语也有这套系统。学会它们，你的英语就不会听起来粗鲁了。',
    items: [
      { word: 'Honestly...', ipa: 'ˈɒnɪstli', usage: '表达真实想法（让后面的话显得真诚）', example: "Honestly, I didn't really enjoy the movie. It was a bit too long for my taste.", exampleZh: '老实说，我不太喜欢那部电影，对我来说太长了点。' },
      { word: 'To be honest...', ipa: 'tə biː ˈɒnɪst', usage: '同 Honestly，稍微正式一点', example: "To be honest, I'm not sure if I'm ready for that kind of responsibility yet.", exampleZh: '说实话，我不确定自己准备好承担那种责任。' },
      { word: 'Actually...', ipa: 'ˈæktʃuəli', usage: '纠正或补充，比 directly 说 "no" 温和得多', example: "Actually, I think the meeting is at 3, not 2.", exampleZh: '其实，我觉得会议是三点，不是两点。' },
      { word: 'I was wondering if...', ipa: 'aɪ wəz ˈwʌndərɪŋ ɪf', usage: '委婉地提出请求（比 "Can you..." 礼貌得多）', example: "I was wondering if you could help me with this report?", exampleZh: '我在想你能不能帮我看看这份报告？' },
      { word: 'Would you mind...', ipa: 'wʊd juː maɪnd', usage: '非常礼貌地请求', example: "Would you mind closing the window? It's a bit chilly.", exampleZh: '你介意关一下窗吗？有点冷。' },
      { word: "It's just that...", ipa: 'ɪts dʒʌst ðæt', usage: '解释你为什么要说/做某事的温和方式', example: "I'd love to join, it's just that I already have plans that evening.", exampleZh: '我很想参加，只是那天晚上已经有安排了。' },
      { word: 'Not to be rude, but...', ipa: 'nɒt tə biː ruːd bʌt', usage: '在要说可能冒犯的话之前缓冲一下', example: "Not to be rude, but I think there might be a better way to handle this.", exampleZh: '不是想冒犯，但我觉得可能有更好的处理方式。' },
    ],
  },
  {
    id: 'emphasis',
    title: { en: 'Adding Emphasis', zh: '加强语气' },
    description: '这些副词让你的表达更生动、更有情感。英语母语者大量使用它们。',
    items: [
      { word: 'Really / So / Super', ipa: 'ˈrɪəli / səʊ / ˈsuːpə', usage: '非常（三个都行，从正式→超随意）', example: "That's super helpful, thank you so much!", exampleZh: '那太有帮助了，非常感谢！' },
      { word: 'Absolutely', ipa: 'ˌæbsəˈluːtli', usage: '完全、绝对（比 yes 强烈得多）', example: '"Do you think we should go?" "Absolutely! It\'ll be amazing."', exampleZh: '"你觉得我们应该去吗？""绝对要去！会很棒的。"' },
      { word: 'Literally', ipa: 'ˈlɪtərəli', usage: '字面意义上、真的（年轻人极常用）', example: "I was literally running to catch the bus. I'm still out of breath!", exampleZh: '我真的是一路跑着赶公交，现在还在喘！' },
      { word: 'Definitely', ipa: 'ˈdefɪnətli', usage: '肯定、绝对（表达确信）', example: "This is definitely the best coffee I've ever had.", exampleZh: '这绝对是我喝过最好的咖啡。' },
      { word: 'Obviously', ipa: 'ˈɒbviəsli', usage: '显然（用在一个你觉得很明显的事情上）', example: "Well, obviously I said yes! Who wouldn't?", exampleZh: '我当然答应了！谁会说不？' },
      { word: 'At all', ipa: 'ət ɔːl', usage: '一点也不（放在否定句末尾加强语气）', example: "I'm not tired at all. Let's keep going!", exampleZh: '我一点也不累，我们继续吧！' },
      { word: 'By far', ipa: 'baɪ fɑː', usage: '远远地、绝对地（用于最高级）', example: "This is by far the best restaurant in the neighborhood.", exampleZh: '这绝对是这附近最好的餐厅。' },
    ],
  },
];
