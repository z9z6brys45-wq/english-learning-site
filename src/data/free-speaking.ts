export interface FreeSpeakingScenario {
  id: string;
  category: string;
  scenario: { en: string; zh: string };
  prompt: string;
  hints: string[];
  reference: string;
  vocab: { en: string; zh: string }[];
}

export const freeSpeakingScenarios: FreeSpeakingScenario[] = [
  // ── About Me ──
  {
    id: 'intro-party',
    category: 'About Me',
    scenario: { en: "You're at a party. Someone walks up to you: 'Hey! I don't think we've met. I'm Sarah.'", zh: '派对上有陌生人走来：嘿，我们好像没见过，我是 Sarah。' },
    prompt: '介绍自己：名字、来自哪里、做什么工作、为什么在这里，然后反问对方。',
    hints: ['Name & where you are from', 'What you do', 'Why you are here', 'Ask them a question back'],
    reference: "Hi Sarah, I'm [name]. Nice to meet you! I'm from China — I moved here about two years ago. I work in marketing, but I'm actually here to improve my English and meet new people. What about you? Are you from around here?",
    vocab: [{ en: 'moved here', zh: '搬来这里' }, { en: 'What about you?', zh: '你呢？' }, { en: 'from around here', zh: '本地人' }],
  },
  {
    id: 'describe-family',
    category: 'About Me',
    scenario: { en: "A new friend asks: 'So, tell me about your family. Do you have any siblings?'", zh: '新朋友问：跟我说说你的家庭吧，有兄弟姐妹吗？' },
    prompt: '描述家庭：几口人、父母做什么、和家人的关系、反问对方。',
    hints: ['Family size', "What parents do", 'Siblings or only child', 'How close you are', 'Ask back'],
    reference: "Sure! I come from a family of four — my parents, my younger sister, and me. My dad runs a small business and my mom is a teacher. My sister is still in university. We're pretty close — I try to call them every weekend to catch up. How about you? Do you have any siblings?",
    vocab: [{ en: 'come from a family of...', zh: '来自……口之家' }, { en: 'runs a small business', zh: '经营小生意' }, { en: 'catch up', zh: '叙旧' }],
  },
  {
    id: 'describe-personality',
    category: 'About Me',
    scenario: { en: "During a coffee chat: 'So how would you describe yourself? Are you more of an introvert or an extrovert?'", zh: '喝咖啡时对方问：你怎么形容自己？偏内向还是外向？' },
    prompt: '描述你的性格：内向还是外向、有什么优点、有什么在改进的地方、给别人什么印象。',
    hints: ['Introvert or extrovert?', 'A positive trait', 'Something you are working on', 'What friends say about you'],
    reference: "I'd say I'm kind of in the middle — an ambivert, I guess. I enjoy socializing, but I also need my alone time to recharge. My friends say I'm a good listener, which I take as a big compliment. I can be a bit shy at first, but once I open up, I'm pretty talkative. I'm working on being more spontaneous — I tend to overthink things sometimes.",
    vocab: [{ en: 'ambivert', zh: '中间性格的人' }, { en: 'recharge', zh: '恢复精力' }, { en: 'open up', zh: '敞开心扉' }, { en: 'overthink', zh: '想太多' }],
  },
  {
    id: 'talk-upbringing',
    category: 'About Me',
    scenario: { en: "A colleague asks over lunch: 'What was it like growing up in China? I'd love to hear about your background.'", zh: '同事吃午饭时问：在中国长大是什么样的？我想听听你的背景。' },
    prompt: '分享你的成长经历：在哪里长大、童年记忆、教育经历、文化差异感受。',
    hints: ['Where you grew up', 'A childhood memory', 'Your education', 'Cultural differences you have noticed'],
    reference: "I was born and raised in Chengdu — you know, the city famous for pandas and spicy food. Growing up, my grandmother played a big role in raising me since both my parents worked. I graduated from university about three years ago with a degree in business. Coming here, the biggest difference I've noticed is how casual people are. In China, there's more formality in how you address people, especially elders.",
    vocab: [{ en: 'born and raised', zh: '出生长大' }, { en: 'played a big role', zh: '起了很大的作用' }, { en: 'formality', zh: '正式性，礼仪' }],
  },

  // ── Daily Life ──
  {
    id: 'weekend-plans',
    category: 'Daily Life',
    scenario: { en: "Friday afternoon. Your coworker asks: 'Got any plans for the weekend?'", zh: '周五下午，同事问：周末有计划吗？' },
    prompt: '分享周末计划：一个活动、为什么期待、然后反问对方的计划，可能发出邀请。',
    hints: ['One specific plan', 'Why you look forward to it', 'Ask about theirs', 'Maybe a casual invitation'],
    reference: "Yeah, actually! A few friends and I are thinking of going hiking on Saturday — the weather is supposed to be gorgeous. Then on Sunday I'm just gonna take it easy, maybe binge-watch something. What about you? Up to anything fun? Actually, do you wanna join us for the hike? The more the merrier!",
    vocab: [{ en: 'supposed to be gorgeous', zh: '据说天气会很好' }, { en: 'take it easy', zh: '放松' }, { en: 'the more the merrier', zh: '人越多越开心' }],
  },
  {
    id: 'morning-routine',
    category: 'Daily Life',
    scenario: { en: "Someone asks: 'You always seem so put-together. What's your morning routine?'", zh: '有人说：你看起来总是很精神，你的早晨日常是怎样的？' },
    prompt: '描述你的早晨：几点起、第一件事做什么、早餐、通勤、有什么习惯。',
    hints: ['Wake-up time', 'First thing you do', 'Breakfast', 'Commute', 'A habit you have'],
    reference: "Honestly, I'm not really a morning person! I usually drag myself out of bed around 7:30. The first thing I do is check my phone — bad habit, I know. I can't function without coffee, so that's step one. I usually skip breakfast during the week, which I know isn't great. My commute takes about 30 minutes by subway and I like listening to podcasts on the way — it's a great way to learn something new before work.",
    vocab: [{ en: 'drag myself out of bed', zh: '把自己从床上拽起来' }, { en: "can't function without...", zh: '没有……就无法运转' }, { en: 'skip breakfast', zh: '不吃早餐' }],
  },
  {
    id: 'describe-home',
    category: 'Daily Life',
    scenario: { en: "You invite a friend over for the first time. They walk in and say: 'Wow, your place is so nice! Tell me about it.'", zh: '第一次请朋友来家里，他们进门说：哇，你家好漂亮！跟我介绍介绍。' },
    prompt: '介绍你的家：户型、最喜欢的角落、怎么布置的、周围社区怎么样。',
    hints: ['Type of home & layout', 'Your favorite spot', 'How you decorated', 'The neighborhood'],
    reference: "Thanks! It's a cozy two-bedroom apartment on the third floor. My favorite spot is definitely the window seat — it gets amazing morning light, perfect for reading. It took me a while to put it all together, but I wanted it to feel warm and inviting. The neighborhood is really quiet too, which I love. There's a great little café around the corner. Make yourself at home!",
    vocab: [{ en: 'cozy', zh: '温馨舒适的' }, { en: 'put it all together', zh: '把一切布置好' }, { en: 'make yourself at home', zh: '别客气，当自己家' }],
  },
  {
    id: 'grocery-shopping',
    category: 'Daily Life',
    scenario: { en: "You run into a friend at the supermarket. They ask: 'Hey! Doing some grocery shopping? What do you usually cook?'", zh: '在超市碰到朋友，对方问：嘿！买菜呢？你平时都做什么菜？' },
    prompt: '聊聊你买什么菜、做什么菜、去哪里买菜、饮食偏好。',
    hints: ['What you are buying now', 'What you usually cook', 'Where you like to shop', 'Any food preferences'],
    reference: "Hey! Yeah, just grabbing a few things for dinner. I'm thinking of making a stir-fry tonight — it's quick and I can throw in whatever vegetables I have. I usually shop here because it's close to home, but on weekends I like going to the farmers' market — the produce is so much fresher. I've been trying to cook more at home lately. It's healthier and honestly, it's kind of therapeutic after a long day.",
    vocab: [{ en: 'grab a few things', zh: '随便买几样东西' }, { en: 'throw in', zh: '随便加进去' }, { en: "farmers' market", zh: '农贸市场' }, { en: 'therapeutic', zh: '治愈的' }],
  },

  // ── Hobbies ──
  {
    id: 'recommend-book',
    category: 'Hobbies',
    scenario: { en: "A friend says: 'I've been wanting to read more. Any good book recommendations?'", zh: '朋友说：我想多读点书，有什么推荐吗？' },
    prompt: '推荐一本书：书名、讲什么、为什么喜欢、适合谁读。',
    hints: ['Book title & author', 'What it is about', 'Why you liked it', 'Who should read it', 'Ask what genres they like'],
    reference: "Oh, tons! If you like stories that really make you think, you have to read 'Sapiens' by Yuval Noah Harari. It's about the whole history of humankind — how we went from cavemen to building civilizations. It completely changed my perspective on so many things. I couldn't put it down. What kind of genres do you usually enjoy? I can give you a more specific recommendation.",
    vocab: [{ en: 'you have to read...', zh: '你一定要读……' }, { en: 'changed my perspective', zh: '改变了我看事情的角度' }, { en: "couldn't put it down", zh: '爱不释手' }],
  },
  {
    id: 'talk-music',
    category: 'Hobbies',
    scenario: { en: "Music is playing at a café. Someone asks: 'I love this song. What kind of music are you into?'", zh: '咖啡馆里放着音乐，有人问：我喜欢这首歌。你喜欢什么类型的音乐？' },
    prompt: '分享你的音乐品味：喜欢什么类型、为什么、最近在听什么、反问对方。',
    hints: ['What genres', 'Why you like them', 'Recent artist or song', 'Ask about theirs'],
    reference: "My taste in music is kind of all over the place! I listen to pretty much everything — from indie folk to hip-hop. Lately I've been really into indie folk actually. It's perfect for chilling out after a long day. I've had this band called Glass Animals on repeat for weeks. Their sound is so unique — you should check them out. How about you? What have you been listening to lately?",
    vocab: [{ en: 'all over the place', zh: '什么都有，很杂' }, { en: 'chilling out', zh: '放松' }, { en: 'on repeat', zh: '循环播放' }],
  },
  {
    id: 'talk-movies',
    category: 'Hobbies',
    scenario: { en: "At a dinner party: 'Has anyone seen any good movies lately? I feel like there's nothing to watch!'", zh: '晚餐聚会上：最近有人看了什么好电影吗？我感觉没啥可看的！' },
    prompt: '推荐一部电影：片名、类型、大概讲什么、为什么好看、有没有反转。',
    hints: ['Movie name & genre', 'Basic plot (no spoilers!)', 'What made it good', 'Would you recommend it?'],
    reference: "Oh, you have to watch 'Everything Everywhere All at Once' if you haven't seen it yet! It's a sci-fi comedy but also surprisingly emotional — I was not expecting to cry during a movie about multiverses. The creativity is just off the charts, and the acting is incredible. There's this one scene with two rocks that somehow made me tear up. I know that sounds weird, but trust me — it's amazing. Have you seen it?",
    vocab: [{ en: 'off the charts', zh: '超乎寻常的好' }, { en: 'tear up', zh: '眼眶湿润' }, { en: 'trust me', zh: '相信我' }, { en: 'it blew my mind', zh: '让我震撼' }],
  },
  {
    id: 'talk-gaming',
    category: 'Hobbies',
    scenario: { en: "A coworker notices your phone wallpaper: 'Is that from a game? Do you play video games?'", zh: '同事看到你的手机壁纸：那是游戏里的吗？你玩电子游戏？' },
    prompt: '聊聊你玩的游戏：喜欢什么类型、最近在玩什么、为什么喜欢、适度问题。',
    hints: ['What kind of gamer you are', 'A game you are playing now', 'Why you like it', 'How you balance gaming time'],
    reference: "Yeah, I'm a casual gamer. I mostly play on weekends when I have some downtime. Lately I've been playing this indie game called 'Hades' — it's a rogue-like with amazing art and a really compelling story. What I love about it is that every run feels different. I try not to play too much during the week though — it can be a real time sink! Are you into gaming too?",
    vocab: [{ en: 'casual gamer', zh: '休闲玩家' }, { en: 'compelling', zh: '吸引人的' }, { en: 'time sink', zh: '时间黑洞' }, { en: 'downtime', zh: '休息时间' }],
  },
  {
    id: 'talk-photography',
    category: 'Hobbies',
    scenario: { en: "Someone sees you taking photos and says: 'Oh, are you into photography? That camera looks fancy!'", zh: '有人看到你在拍照：哦，你喜欢摄影？那相机看起来好专业！' },
    prompt: '聊聊摄影爱好：怎么开始的、喜欢拍什么、用什么设备、摄影给你的感受。',
    hints: ['How you got into it', 'What you like to photograph', 'Your gear', 'How it makes you feel'],
    reference: "Yeah, I've been into photography for a couple of years now. I started with just my phone, but I upgraded to this camera last year. I love capturing candid moments — when people aren't posing, that's when you get the real expressions. Street photography is probably my favorite. There's something really satisfying about freezing a moment in time. Honestly, it's also taught me to notice beautiful little details that I used to walk right past.",
    vocab: [{ en: 'candid moments', zh: '自然的瞬间' }, { en: 'freezing a moment', zh: '凝固瞬间' }, { en: 'walk right past', zh: '径直走过（忽略）' }],
  },

  // ── Work ──
  {
    id: 'talk-job',
    category: 'Work',
    scenario: { en: "At a networking event: 'So, what do you do for a living?'", zh: '社交活动上：你是做什么工作的？' },
    prompt: '介绍工作：公司类型、职位、做多久了、喜欢什么、有什么挑战。',
    hints: ['Company & role', 'How long you have been there', 'What you enjoy', 'A challenge'],
    reference: "I work as a graphic designer at a medium-sized marketing agency. I've been with the company for about three years now. What I love most is that every day is different — one day I'm designing a brand identity, the next I'm working on social media graphics. The work can be pretty demanding when deadlines are tight, but I find it really rewarding to see the final product come together. What about you? What do you do?",
    vocab: [{ en: 'I work as a...', zh: '我做……工作' }, { en: "I've been with the company for...", zh: '我在公司已经……' }, { en: 'demanding but rewarding', zh: '辛苦但有成就感' }],
  },
  {
    id: 'talk-career',
    category: 'Work',
    scenario: { en: "Your mentor asks: 'So, where do you see yourself in five years? What's your dream career path?'", zh: '导师问你：五年后你觉得自己会在哪里？你的理想职业路径是什么？' },
    prompt: '聊聊职业规划：长期目标、短期目标、想学什么、最看重什么。',
    hints: ['Long-term vision', 'Next step', 'Skills you want to learn', 'What matters most to you'],
    reference: "That's such a tough question! In the long run, I'd love to start my own business — maybe something in e-commerce. But right now I'm focused on building up my portfolio and gaining more experience. I think the next step for me is moving into a management role in the next couple of years. Work-life balance is really important to me though — I'm not willing to sacrifice my personal life for my career. Baby steps, you know?",
    vocab: [{ en: 'in the long run', zh: '从长远看' }, { en: 'building up my portfolio', zh: '建立作品集' }, { en: 'baby steps', zh: '一步一步来' }, { en: 'sacrifice', zh: '牺牲' }],
  },
  {
    id: 'talk-office',
    category: 'Work',
    scenario: { en: "Monday morning at the office kitchen. A coworker pours coffee and sighs: 'How was your weekend? Please tell me you did something fun.'", zh: '周一早上办公室茶水间，同事倒了杯咖啡叹了口气：周末怎么样？告诉我你干了什么好玩的。' },
    prompt: '聊周末 + 办公室寒暄：周末做了什么、吐槽周一、聊聊这周任务。',
    hints: ['What you did on weekend', 'Sympathize about Monday', 'What is on your plate this week'],
    reference: "It was too short, as always! I managed to squeeze in a hike on Saturday though — the weather was perfect. Sunday was pretty low-key, just meal prepped and watched a movie. I know what you mean about Monday though — I'm counting down the days until Friday already. This week is going to be busy — I've got that big presentation on Thursday. How about you? Got a lot on your plate?",
    vocab: [{ en: 'squeeze in', zh: '挤出时间做' }, { en: 'low-key', zh: '低调的，平淡的' }, { en: 'counting down the days', zh: '数着日子等' }, { en: 'a lot on your plate', zh: '手头很多事' }],
  },

  // ── Weather ──
  {
    id: 'talk-weather',
    category: 'Weather',
    scenario: { en: "You bump into a neighbor outside: 'Beautiful day, isn't it? Perfect weather for a walk.'", zh: '外面碰到邻居：天气真好，对吧？正适合散步。' },
    prompt: '回应天气话题：同意、加自己观察、提周末天气、自然过渡到别的话题。',
    hints: ['Agree enthusiastically', 'Add your observation', 'Weekend forecast', 'Transition to another topic'],
    reference: "Absolutely gorgeous! Makes such a nice change from all that rain we had last week — I thought I'd never see the sun again. I heard it's supposed to stay like this through the weekend, which is perfect because I'm planning a barbecue on Saturday. Fingers crossed the weather holds up! Speaking of the weekend, have you tried that new restaurant that just opened?",
    vocab: [{ en: 'makes a nice change from...', zh: '比起……是个好变化' }, { en: 'supposed to stay like this', zh: '据说会保持这样' }, { en: 'fingers crossed', zh: '祈祷好运' }, { en: 'speaking of...', zh: '说到……' }],
  },
  {
    id: 'talk-extreme-weather',
    category: 'Weather',
    scenario: { en: "There was a huge thunderstorm last night. At the office: 'Did you see that lightning last night? It was crazy!'", zh: '昨晚大雷暴，办公室里有人说：你看到昨晚的闪电了吗？太疯狂了！' },
    prompt: '分享极端天气经历：昨晚发生了什么、你怎么应对的、之前类似的经历。',
    hints: ['What happened last night', 'How you reacted', 'A past weather story', 'Ask about theirs'],
    reference: "I know! I've never seen anything like it. The lightning lit up the whole sky — it was both terrifying and beautiful at the same time. My power actually went out for about an hour, so I was just sitting in the dark with a candle, waiting for it to pass. It reminded me of this typhoon we had back home a few years ago — the wind was howling all night and I barely got any sleep. Have you ever been through anything like that?",
    vocab: [{ en: 'lit up the whole sky', zh: '照亮了整个天空' }, { en: 'power went out', zh: '停电了' }, { en: 'howling', zh: '呼啸的' }],
  },

  // ── Food ──
  {
    id: 'talk-food',
    category: 'Food',
    scenario: { en: "At a dinner party: 'This food is amazing! Are you a foodie? What's your favorite cuisine?'", zh: '晚餐聚会上：这菜太好吃了！你是吃货吗？最喜欢什么菜系？' },
    prompt: '聊聊美食：是不是吃货、最喜欢的菜系、具体一道菜、有没有不吃的。',
    hints: ['Are you a foodie?', 'Favorite cuisine', 'A specific dish', 'Anything you do not eat'],
    reference: "I'm a total foodie — I'll try anything once, the weirder the better! If I had to pick a favorite, it would probably be Japanese food. I could eat sushi every single day and never get tired of it. I'm also a huge fan of spicy food — the hotter, the better. My friends think I'm crazy, but I just love that kick. I'm not a picky eater at all — I think the only thing I can't handle is cilantro. It tastes like soap to me!",
    vocab: [{ en: "I'll try anything once", zh: '什么都愿意试一次' }, { en: 'the hotter, the better', zh: '越辣越好' }, { en: 'that kick', zh: '那种刺激感' }, { en: "can't handle", zh: '受不了' }],
  },
  {
    id: 'order-restaurant',
    category: 'Food',
    scenario: { en: "You're at a restaurant. The server comes over: 'Are you ready to order?'", zh: '在餐厅，服务员过来：您准备好点餐了吗？' },
    prompt: '点餐：一道主菜、换配菜、问一个问题、要账单、分开付。',
    hints: ['Order a main dish', 'Swap a side', 'Ask a food question', 'Ask for the bill', 'Split payment'],
    reference: "I think we're ready. I'll have the grilled chicken, please. Actually, can I substitute the fries for a side salad? And one question — is the chicken spicy or mild? I'm okay with either, just want to know. Thanks! ... Later: Could we get the bill, please? And can we split it two ways?",
    vocab: [{ en: "I'll have the...", zh: '我要……' }, { en: 'substitute... for...', zh: '把……换成……' }, { en: 'split it two ways', zh: '分两份付' }],
  },
  {
    id: 'talk-coffee',
    category: 'Food',
    scenario: { en: "A colleague says: 'I'm going on a coffee run. Want anything?'", zh: '同事说：我要去买咖啡，给你带一杯？' },
    prompt: '咖啡店里：你要什么咖啡、描述你的口味、聊聊咖啡习惯。',
    hints: ['What drink you want', 'Hot or iced', 'Any customizations', 'Your coffee habits'],
    reference: "Oh, you're a lifesaver! Can I get a latte with oat milk, please? Iced, actually — it's way too hot for a hot coffee today. I've been trying to cut back on caffeine in the afternoons, but mornings? Non-negotiable. I can't function without my morning coffee. Honestly, I've gotten really into specialty coffee lately — pour-over, cold brew, you name it. I'm becoming a bit of a coffee snob!",
    vocab: [{ en: "you're a lifesaver", zh: '你是救命恩人' }, { en: 'cut back on caffeine', zh: '减少咖啡因' }, { en: 'non-negotiable', zh: '没得商量的' }, { en: 'coffee snob', zh: '咖啡挑剔者' }],
  },
  {
    id: 'talk-cooking',
    category: 'Food',
    scenario: { en: "At a potluck dinner: 'Did you make this? It's delicious! Do you cook a lot?'", zh: '在百乐餐聚会上：这是你做的？太好吃了！你经常做饭吗？' },
    prompt: '聊聊做饭：你爱做饭吗、招牌菜是什么、怎么学的、有什么心得。',
    hints: ['Do you enjoy cooking?', 'Your signature dish', 'How you learned', 'A cooking tip'],
    reference: "Thank you! Yeah, I made it from scratch. Cooking is actually my therapy after a long day — there's something so satisfying about chopping vegetables. My signature dish is probably mapo tofu. I learned by watching my mom in the kitchen growing up, but honestly, YouTube has been a game-changer for learning new techniques. The secret to good cooking is seasoning — don't be afraid of salt! And always taste as you go.",
    vocab: [{ en: 'from scratch', zh: '从零开始做' }, { en: 'signature dish', zh: '招牌菜' }, { en: 'game-changer', zh: '改变一切的东西' }, { en: 'taste as you go', zh: '边做边尝' }],
  },

  // ── Travel ──
  {
    id: 'tell-travel-story',
    category: 'Travel',
    scenario: { en: "At a dinner party: 'I heard you love traveling! What's the most memorable trip you've ever taken?'", zh: '晚餐聚会上：听说你很喜欢旅行！最难忘的一次旅行是什么？' },
    prompt: '讲一个旅行故事：去哪、和谁、发生了什么、为什么难忘。',
    hints: ['Where & when', 'Who with', 'Something unexpected or funny', 'Why it was memorable'],
    reference: "Oh, that's a tough one! I think the most unforgettable trip was when I went to Japan two years ago. I went with my best friend and we did a three-week trip from Tokyo down to Kyoto. The highlight was getting completely lost in Tokyo one night — we couldn't read any of the signs — and we stumbled upon this tiny ramen shop in a back alley. It turned out to be the best ramen I've ever had! Those happy accidents are what make travel so special.",
    vocab: [{ en: 'the highlight was...', zh: '最精彩的是……' }, { en: 'stumbled upon', zh: '偶然发现' }, { en: 'happy accidents', zh: '美好的意外' }],
  },
  {
    id: 'plan-trip',
    category: 'Travel',
    scenario: { en: "A friend says: 'I'm thinking of going to China next year. You're from there, right? Any recommendations?'", zh: '朋友说：我打算明年去中国，你是那里来的吧？有什么推荐吗？' },
    prompt: '推荐你的家乡/国家旅游：去哪、吃什么、注意什么、什么时候去最好。',
    hints: ['Must-visit cities or places', 'Food to try', 'Cultural tips', 'Best time to visit'],
    reference: "Oh, you're going to love it! If you can, you have to visit at least three cities to get a real feel for the country. Start in Beijing for the history — the Great Wall and the Forbidden City are absolute musts. Then go to Chengdu for the food and pandas. Seriously, the food there is out of this world — just be prepared for the spice! Spring and autumn are the best times to go — summer is way too hot and crowded. One tip: learn a few basic phrases like 'ni hao' and 'xie xie' — locals really appreciate it.",
    vocab: [{ en: 'absolute musts', zh: '绝对必去的地方' }, { en: 'out of this world', zh: '好吃得不得了' }, { en: 'be prepared for...', zh: '做好……的准备' }, { en: 'locals appreciate it', zh: '当地人很感激' }],
  },
  {
    id: 'culture-shock',
    category: 'Travel',
    scenario: { en: "Someone asks: 'What was the biggest culture shock when you first moved abroad?'", zh: '有人问：你刚出国时最大的文化冲击是什么？' },
    prompt: '分享文化冲击经历：什么让你惊讶、怎么适应的、有什么好笑的失误。',
    hints: ['What surprised you most', 'How you adapted', 'A funny mistake', 'What you appreciate now'],
    reference: "There were so many things! The biggest one was probably how casual people are here. Back home, there's more formality in how you address people, especially elders or bosses. I remember I kept saying 'Mr.' and 'Mrs.' to everyone for the first month and people thought I was so formal. Another thing — everyone asks 'How are you?' but they don't actually want a real answer! I used to start telling people about my day and they'd look confused. Now I know the answer is just 'Good, you?'",
    vocab: [{ en: 'culture shock', zh: '文化冲击' }, { en: 'address people', zh: '称呼别人' }, { en: 'they would look confused', zh: '他们一脸困惑' }],
  },

  // ── Fashion ──
  {
    id: 'talk-style',
    category: 'Fashion',
    scenario: { en: "A friend compliments you: 'I love your style! Where do you usually shop?'", zh: '朋友夸你：我喜欢你的风格！你平时在哪儿买衣服？' },
    prompt: '聊穿搭风格：你的风格是什么、在哪购物、最近买的好东西、搭配建议。',
    hints: ['Describe your style', 'Where you shop', 'A recent purchase', 'A style tip'],
    reference: "Thank you! My style is pretty casual — jeans and a T-shirt is kind of my go-to outfit. I'm not really into fast fashion; I prefer investing in quality pieces that last. I actually got this jacket from a thrift store, believe it or not — you can find some real gems if you're patient! I think the key is to dress comfortably but still look put-together. And layering is the easiest way to make a simple outfit look more interesting.",
    vocab: [{ en: 'go-to outfit', zh: '标配穿搭' }, { en: 'investing in quality pieces', zh: '投资好品质的单品' }, { en: 'thrift store', zh: '二手店' }, { en: 'look put-together', zh: '看起来得体' }],
  },
  {
    id: 'talk-skincare',
    category: 'Fashion',
    scenario: { en: "A friend says: 'Your skin looks amazing! What's your secret?'", zh: '朋友说：你皮肤看起来太好了，有什么秘诀？' },
    prompt: '分享护肤心得：你的流程、关键产品、最重要的习惯、推荐什么。',
    hints: ['Your skincare routine', 'Must-have product', 'Most important habit', 'A recommendation'],
    reference: "Honestly? Drinking tons of water and never sleeping with makeup on. Those two things made the biggest difference for me. My routine is pretty simple — cleanser, moisturizer, and sunscreen. Sunscreen is non-negotiable for me, rain or shine. I've been really into Korean skincare lately though. Their products are so gentle and effective. My holy grail product is definitely this Korean essence I've been using — it's a total game-changer for hydration.",
    vocab: [{ en: 'non-negotiable', zh: '必须的，没商量' }, { en: 'holy grail', zh: '圣杯，最爱的产品' }, { en: 'game-changer', zh: '改变一切的东西' }],
  },

  // ── Sports ──
  {
    id: 'talk-exercise',
    category: 'Sports',
    scenario: { en: "A friend asks: 'Do you work out? You look like you stay pretty active.'", zh: '朋友问：你锻炼吗？你看起来挺有活力的。' },
    prompt: '分享你的运动习惯：做什么运动、频率、为什么、有什么困难。',
    hints: ['What exercise you do', 'How often', 'Why you do it', 'A struggle'],
    reference: "Thanks! I try to work out at least three times a week, but some weeks it just doesn't happen. I'm not really a gym person — I prefer outdoor activities. Running along the river is my go-to. The view never gets old and it's my stress relief. To be honest, the hardest part is just getting started. Once I'm out the door, I'm fine. But getting out the door? That's the battle. I find that having a workout buddy makes a huge difference — you keep each other accountable.",
    vocab: [{ en: 'work out', zh: '锻炼' }, { en: 'the view never gets old', zh: '景色永远不会腻' }, { en: 'accountable', zh: '互相监督的' }, { en: "that's the battle", zh: '那才是难点' }],
  },
  {
    id: 'talk-outdoor',
    category: 'Sports',
    scenario: { en: "Someone says: 'I need to get outside more. What outdoor activities do you recommend for a beginner?'", zh: '有人说：我需要多去户外，有什么适合初学者的户外活动推荐吗？' },
    prompt: '推荐户外活动：什么活动、需要什么准备、什么季节合适、你的体验。',
    hints: ['Activity recommendation', 'What you need', 'Best season', 'Your personal experience'],
    reference: "Hiking is the perfect starting point! It's beginner-friendly and you don't need much gear — just comfortable shoes and a water bottle. Start with easy trails and work your way up. Spring and autumn are the best seasons for it — not too hot, not too cold. I went on my first hike a few years ago and now it's my happy place. There's something so peaceful about being out in nature. The best hikes are the ones that end with an amazing view — makes all the effort totally worth it.",
    vocab: [{ en: 'beginner-friendly', zh: '适合初学者的' }, { en: 'work your way up', zh: '循序渐进' }, { en: 'happy place', zh: '快乐源泉' }, { en: 'makes all the effort worth it', zh: '让一切努力都值得' }],
  },

  // ── Tech ──
  {
    id: 'talk-social-media',
    category: 'Tech',
    scenario: { en: "Over coffee: 'How much time do you spend on social media? I feel like I'm addicted.'", zh: '喝咖啡时：你每天在社交媒体上花多少时间？我感觉自己上瘾了。' },
    prompt: '聊聊社交媒体习惯：用什么App、花多少时间、觉得有用还是浪费时间、试过戒断吗。',
    hints: ['What platforms', 'How much time', 'Positive or negative?', 'Ever tried a detox?'],
    reference: "Honestly, probably more than I'd like to admit. My screen time report is always a wake-up call. I mainly use Instagram — it's kind of a love-hate relationship. On one hand, I follow a lot of educational accounts so at least I'm learning something. But on the other hand, the mindless scrolling is a real time suck. I actually did a social media detox for a week last month and it was surprisingly liberating. I've started leaving my phone in another room when I work. Highly recommend trying it!",
    vocab: [{ en: 'wake-up call', zh: '警钟' }, { en: 'love-hate relationship', zh: '爱恨交加' }, { en: 'mindless scrolling', zh: '无意识刷手机' }, { en: 'social media detox', zh: '社交媒体戒断' }, { en: 'liberating', zh: '让人感到自由的' }],
  },
  {
    id: 'talk-ai',
    category: 'Tech',
    scenario: { en: "At a tech meetup: 'So what's your take on AI? Is it going to take all our jobs?'", zh: '在科技聚会上：你怎么看AI？它会把我们的工作都抢走吗？' },
    prompt: '讨论AI：你用AI工具吗、对工作的影响、机遇还是威胁、未来展望。',
    hints: ['Do you use AI tools?', 'Impact on jobs', 'Opportunity or threat?', 'What the future looks like'],
    reference: "I think AI is kind of a double-edged sword. I use AI tools pretty regularly for work — they save me so much time on repetitive tasks, it's incredible. But I do worry about how it'll affect certain jobs in the next few years. I think the key is learning to work WITH AI, not being replaced by it. That's what always happens with new technology — some jobs disappear, but new ones emerge too. What's your take? Do you see it as more of an opportunity or a threat?",
    vocab: [{ en: "what's your take?", zh: '你怎么看？' }, { en: 'double-edged sword', zh: '双刃剑' }, { en: 'repetitive tasks', zh: '重复性任务' }, { en: 'emerge', zh: '出现' }],
  },
  {
    id: 'recommend-app',
    category: 'Tech',
    scenario: { en: "A friend complains: 'I'm so disorganized. I need an app to keep my life together.'", zh: '朋友抱怨：我太没条理了，需要个App来整理我的生活。' },
    prompt: '推荐一个效率App：叫什么、做什么用、为什么好、怎么开始。',
    hints: ['App name', 'What it does', 'Why it is great', 'How to get started'],
    reference: "You should check out Notion! It's like a digital workspace — you can customize it for pretty much anything. I use it for to-do lists, note-taking, project planning — literally everything. The best part is you can start with a template so you don't have to build everything from scratch. There's a free version that's pretty generous too. Give it a try! I think it'll be a game-changer for you. Just don't spend too much time making it look pretty — that's a trap I fell into!",
    vocab: [{ en: 'you should check out...', zh: '你应该试试……' }, { en: 'give it a try', zh: '试一下' }, { en: 'pretty generous', zh: '相当大方的' }, { en: "a trap I fell into", zh: '我踩过的坑' }],
  },
];
