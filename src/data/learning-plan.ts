export interface WeekPlan {
  week: number;
  title: string;
  focus: string;
  topics: string[]; // topic IDs
  days: { day: number; task: string; tip: string }[];
}

export const learningPlan: WeekPlan[] = [
  {
    week: 1, title: 'Breaking the Ice', focus: '自我介绍 — 学会流利地介绍自己',
    topics: ['basic-introduction', 'my-personality'],
    days: [
      { day: 1, task: "Learn 5 sentences from 'Basic Self-Introduction'. Listen and repeat each 3 times.", tip: "Don't just read — say it out loud, even if you're alone." },
      { day: 2, task: "Memorize the 'First Meeting at a Party' dialogue. Practice both roles.", tip: "Record yourself and compare with the audio." },
      { day: 3, task: "Learn 5 sentences from 'My Personality'. Focus on the words 'easygoing', 'introvert', 'extrovert'.", tip: "These 3 words come up in almost every first conversation." },
      { day: 4, task: "Practice with flashcards for both topics. Mark sentences you struggle with.", tip: "Only mark 'Got It' if you can say it WITHOUT looking." },
      { day: 5, task: "Free speaking: introduce yourself for 1 minute. No script, just talk.", tip: "Use your phone to record. Listen back — it's painful but effective." },
      { day: 6, task: "Review all sentences from Week 1. Focus on the ones you marked as difficult.", tip: "Say each sentence 5 times fast — build muscle memory." },
      { day: 7, task: "Rest day! But listen to English music or a podcast for 30 minutes.", tip: "Passive exposure still helps. Try '6 Minute English' from BBC." },
    ],
  },
  {
    week: 2, title: 'Going Deeper', focus: '家庭与背景 — 让别人更了解你',
    topics: ['my-family', 'my-background'],
    days: [
      { day: 1, task: "Learn 6 sentences from 'My Family'. Practice family vocabulary: siblings, only child, close-knit.", tip: "'Only child' is a very common phrase — learn it well." },
      { day: 2, task: "Memorize the family dialogue. Practice asking 'Do you have any siblings?'", tip: "This is one of the most common follow-up questions in English." },
      { day: 3, task: "Learn 6 sentences from 'My Background'. Focus on 'born and raised', 'graduated from', 'grew up'.", tip: "These 3 phrases are the backbone of any background conversation." },
      { day: 4, task: "Flashcard review: all sentences from weeks 1 and 2.", tip: "Spaced repetition: if you already know it well, don't waste time on it." },
      { day: 5, task: "Free speaking: talk about your family and background for 2 minutes.", tip: "Don't worry about mistakes. The goal is to keep talking without stopping." },
      { day: 6, task: "Combine everything: introduce yourself + personality + family + background in one flow.", tip: "This should now take you 2-3 minutes. That's a solid self-introduction!" },
      { day: 7, task: "Watch a YouTube video of someone introducing themselves in English. Take notes on phrases you like.", tip: "Search 'self introduction in English' — there are thousands of examples." },
    ],
  },
  {
    week: 3, title: 'Daily Chitchat', focus: '日常生活 — 学会聊日常生活',
    topics: ['morning-routine', 'weekend-plans'],
    days: [
      { day: 1, task: "Learn 5 sentences about morning routines. Practice 'I usually...', 'I can't start my day without...'", tip: "'Usually' is the #1 most useful adverb for talking about habits." },
      { day: 2, task: "Memorize the morning routine dialogue. Practice asking 'Are you a morning person?'", tip: "This question alone can start a 5-minute conversation." },
      { day: 3, task: "Learn 6 sentences about weekend plans. Focus on casual phrases: 'take it easy', 'binge-watch', 'grab brunch'.", tip: "These casual phrases make you sound natural, not like a textbook." },
      { day: 4, task: "Practice making weekend plans dialogue. Learn to invite: 'Wanna join?', 'How about 2pm?'", tip: "'Wanna' = 'want to'. Very casual, very common." },
      { day: 5, task: "Flashcard practice: all Week 3 sentences.", tip: "Try to answer each card in a full sentence, not just one word." },
      { day: 6, task: "Free speaking: describe your ideal weekend for 1 minute.", tip: "Use the phrases you learned: 'I might...', 'I'm thinking of...', 'How about...'" },
      { day: 7, task: "Rest. But practice small talk with yourself in the mirror for 5 minutes.", tip: "Mirror practice feels weird but it builds confidence for real conversations." },
    ],
  },
  {
    week: 4, title: 'Shopping & Home Life', focus: '购物与居家 — 日常生活的另一半',
    topics: ['shopping', 'at-home', 'time-management'],
    days: [
      { day: 1, task: "Learn 5 sentences from 'Shopping'. Practice store conversations: 'just browsing', 'try this on', 'fitting room'.", tip: "'Just browsing' is the magic phrase — say it and shop assistants leave you alone." },
      { day: 2, task: "Memorize the clothing store dialogue. Learn to ask for sizes and discounts.", tip: "'Do you have a student discount?' can save you money at many stores." },
      { day: 3, task: "Learn 5 sentences from 'At Home'. Practice phrases: 'make yourself at home', 'cozy', 'show you around'.", tip: "These house-related phrases are essential when you have guests over." },
      { day: 4, task: "Learn 5 sentences from 'Time Management'. Practice: 'procrastinate', 'prioritize', 'stay on track'.", tip: "Talking about productivity is great office small talk material." },
      { day: 5, task: "Flashcard review: all sentences from Weeks 1-4 (should be ~80 sentences now).", tip: "This is your first big review. How many can you say without looking?" },
      { day: 6, task: "Free speaking: describe your home and your shopping habits.", tip: "Use 'I live in...', 'My favorite spot is...', 'I prefer shopping...'" },
      { day: 7, task: "Listen to an English conversation about daily life. Shadow it — repeat every sentence right after you hear it.", tip: "Shadowing trains your mouth to move the English way. Do it for 10 minutes." },
    ],
  },
  {
    week: 5, title: 'Fun & Leisure', focus: '兴趣爱好 — 聊你真正喜欢的东西',
    topics: ['reading-books', 'music', 'movies-tv'],
    days: [
      { day: 1, task: "Learn 5 sentences about reading. Practice: 'avid reader', 'gripping', 'couldn't put it down'.", tip: "'I couldn't put it down' is the ultimate book compliment." },
      { day: 2, task: "Learn 5 sentences about music. Practice: 'taste in music', 'on repeat', 'catchy'.", tip: "Music is the easiest conversation topic — everyone has an opinion." },
      { day: 3, task: "Learn 5 sentences about movies. Practice: 'movie buff', 'plot twist', 'blew my mind'.", tip: "'Have you seen...?' is your go-to movie conversation starter." },
      { day: 4, task: "Memorize the movie discussion dialogue. Practice giving your opinion: 'I thought it was...', 'The best part was...'", tip: "Always follow 'I liked it' with WHY. That's what makes a conversation." },
      { day: 5, task: "Flashcard practice: all hobby-related sentences.", tip: "Practice saying which hobbies YOU actually enjoy, not just the example sentences." },
      { day: 6, task: "Free speaking: talk about your favorite book, song, and movie for 2 minutes each.", tip: "Real conversations about hobbies go deep. Have specific examples ready." },
      { day: 7, task: "Find an English video about your actual hobby. Write down 5 new phrases you hear.", tip: "Authentic content about YOUR interests is the best learning material." },
    ],
  },
  {
    week: 6, title: 'Weather & Games', focus: '天气闲聊加游戏 — 经典社交话题',
    topics: ['weather-talk', 'four-seasons', 'gaming', 'arts-crafts'],
    days: [
      { day: 1, task: "Learn 5 sentences from 'Weather Small Talk'. Practice: 'Beautiful day, isn't it?', 'It's freezing!', 'pouring down'.", tip: "Weather small talk is THE universal English conversation starter. Master it." },
      { day: 2, task: "Memorize the weather dialogue. Practice the tag question pattern: '..., isn't it?'", tip: "Tag questions make statements into conversations. Use them constantly." },
      { day: 3, task: "Learn 4 sentences about seasons. Practice describing weather with sensory words.", tip: "'Crisp autumn air', 'blazing summer sun' — specific descriptions sound more native." },
      { day: 4, task: "Learn 5 sentences about gaming and arts. Pick whichever interests you more.", tip: "Gaming vocabulary is very casual: 'I'm really into...', 'time sink', 'immersive'." },
      { day: 5, task: "Flashcard review: focus on the sentences you've been avoiding.", tip: "The sentences you avoid are exactly the ones you need to practice most." },
      { day: 6, task: "Free speaking: start a conversation with weather, then transition to your weekend plans.", tip: "Weather → weekend plans is the most natural small talk flow. Practice it." },
      { day: 7, task: "Rest + passive learning. Watch a movie with English subtitles ON.", tip: "Subtitles in English (not Chinese) help you connect sounds to words." },
    ],
  },
  {
    week: 7, title: 'Work Life', focus: '工作 — 学会聊职业',
    topics: ['my-job', 'office-small-talk', 'colleagues'],
    days: [
      { day: 1, task: "Learn 6 sentences from 'My Job'. Practice: 'I work as a...', 'What do you do for a living?'", tip: "Never say 'What's your job?' — it sounds too direct and slightly rude." },
      { day: 2, task: "Learn 6 sentences from 'Office Small Talk'. Practice Monday morning chat.", tip: "Office small talk pattern: Monday = weekend recap, Friday = weekend plans." },
      { day: 3, task: "Memorize the office dialogue. Practice casual phrases: 'swamped', 'catch up', 'squeeze in'.", tip: "'I'm swamped' is the universal way to say you're very busy." },
      { day: 4, task: "Learn 5 sentences about colleagues. Practice: 'get along', 'supportive', 'half the battle'.", tip: "Always speak positively about coworkers — word gets around." },
      { day: 5, task: "Flashcard review: all work-related sentences.", tip: "Try to adapt each sentence to describe YOUR actual job." },
      { day: 6, task: "Free speaking: describe your job, your boss, and your typical workday.", tip: "Aim for 3 minutes. Start with what you do, then how you feel about it." },
      { day: 7, task: "Listen to a business English podcast. Write down 3 new professional phrases.", tip: "'All Ears English' and 'Business English Pod' are great for this." },
    ],
  },
  {
    week: 8, title: 'Career & Learning', focus: '职业发展和学习 — 聊未来规划',
    topics: ['studying', 'career-goals'],
    days: [
      { day: 1, task: "Learn 6 sentences about studying. Practice: 'take an online course', 'pick up a skill', 'lifelong learning'.", tip: "'I've been trying to learn...' is a humble way to share your learning journey." },
      { day: 2, task: "Memorize the learning goals dialogue. Practice: 'What made you decide to...?'", tip: "This question shows genuine interest and leads to deeper conversation." },
      { day: 3, task: "Learn 6 sentences about career goals. Practice: 'in the long run', 'baby steps', 'figure it out'.", tip: "It's OK to say 'I'm still figuring it out' — it's honest and relatable." },
      { day: 4, task: "Practice the 'Where do you see yourself in 5 years?' question.", tip: "This is asked in almost every English job interview. Have an answer ready." },
      { day: 5, task: "Flashcard review: all work & study sentences from Weeks 7-8.", tip: "Can you talk about your job and career goals for 5 minutes without stopping?" },
      { day: 6, task: "Free speaking: explain your career path so far and where you want to go.", tip: "Use 'I started out as...', 'then I moved into...', 'eventually I'd love to...'" },
      { day: 7, task: "Rest. Watch a TED Talk about career development with English subtitles.", tip: "TED Talks have excellent transcripts you can read along with." },
    ],
  },
  {
    week: 9, title: 'Food & Dining', focus: '美食 — 大家最爱聊的话题',
    topics: ['favorite-foods', 'cooking-home', 'eating-out', 'coffee-tea'],
    days: [
      { day: 1, task: "Learn 5 sentences about favorite foods. Practice: 'foodie', 'sweet tooth', 'comfort food'.", tip: "'I'm a total foodie' is a fun, casual self-description everyone understands." },
      { day: 2, task: "Learn 5 sentences about cooking. Practice: 'from scratch', 'signature dish', 'not much of a cook'.", tip: "Even if you can't cook well, these phrases let you talk about it naturally." },
      { day: 3, task: "Learn 6 sentences from 'Eating Out'. Practice ordering and splitting the bill.", tip: "'It's my treat' is warmer than 'I'll pay'. 'Split the bill' means everyone pays their share." },
      { day: 4, task: "Learn 5 sentences about coffee and tea. Practice ordering: 'Can I get a latte with oat milk?'", tip: "Coffee orders are a language of their own: flat white, cold brew, americano — learn these!" },
      { day: 5, task: "Memorize the restaurant ordering dialogue. Practice with a friend or in the mirror.", tip: "'I'll have the...' and 'Can I substitute...?' are your restaurant power phrases." },
      { day: 6, task: "Flashcard review: all food-related sentences.", tip: "Food is THE most universal conversation topic. Master these sentences well." },
      { day: 7, task: "Go to an English menu online. Practice ordering everything on it out loud.", tip: "Find a restaurant menu from an English-speaking country and read it aloud." },
    ],
  },
  {
    week: 10, title: 'Style & Fitness', focus: '穿搭与运动 — 年轻人最爱聊的话题',
    topics: ['clothing-style', 'makeup-beauty', 'exercise-habits', 'gym-workout'],
    days: [
      { day: 1, task: "Learn 5 sentences about clothing style. Practice complimenting: 'That looks great on you!', 'Where did you get it?'", tip: "Complimenting someone's outfit is one of the best conversation starters." },
      { day: 2, task: "Learn 5 sentences about makeup and skincare. Practice: 'holy grail', 'skincare routine', 'non-negotiable'.", tip: "Beauty vocabulary is full of fun expressions — 'holy grail' means your absolute favorite." },
      { day: 3, task: "Learn 6 sentences about exercise habits. Practice: 'work out', 'slack off', 'get back into it'.", tip: "'I've been slacking off lately' is a natural, honest way to admit you haven't been exercising." },
      { day: 4, task: "Learn 5 gym-related sentences. Practice: 'How many sets do you have left?', 'work in'.", tip: "Gym etiquette phrases are essential if you go to a gym in an English-speaking country." },
      { day: 5, task: "Flashcard review: all fashion & sports sentences.", tip: "These are great 'weekend conversation' topics — casual, fun, and relatable." },
      { day: 6, task: "Free speaking: describe your style and your fitness routine for 3 minutes.", tip: "Use recently learned phrases naturally: 'My go-to outfit is...', 'I try to work out...'" },
      { day: 7, task: "Watch a fashion or fitness YouTuber in English. Mimic their speaking style.", tip: "Find someone whose accent and energy you like. Try to copy not just words, but tone." },
    ],
  },
  {
    week: 11, title: 'Travel Talk', focus: '旅行 — 最有故事的话题',
    topics: ['travel-experiences', 'planning-trips', 'transportation', 'hotels', 'local-culture'],
    days: [
      { day: 1, task: "Learn 6 sentences from 'Travel Experiences'. Practice telling a travel story.", tip: "'The most unforgettable trip I've ever taken was...' — have this answer ready." },
      { day: 2, task: "Learn 5 sentences about planning trips. Practice: 'rough itinerary', 'go with the flow', 'bucket list'.", tip: "'Bucket list' is a universally understood concept. Learn to talk about yours." },
      { day: 3, task: "Learn 5 sentences about transportation and hotels. Practice practical phrases.", tip: "'Does this bus go to...?', 'I have a reservation under...' — these are survival phrases." },
      { day: 4, task: "Learn 5 sentences about local culture. Practice: 'cultural faux pas', 'culture shock', 'customs'.", tip: "Showing respect for local customs is a great topic — people love to explain their culture." },
      { day: 5, task: "Flashcard review: all travel sentences.", tip: "Travel stories are the best conversation material. Have 2-3 good stories ready." },
      { day: 6, task: "Free speaking: tell your best travel story for 3 minutes. Record it.", tip: "A good story has: where you went, what happened, how you felt. Keep it simple." },
      { day: 7, task: "Watch a travel vlog in English. Write down phrases the host uses to describe places.", tip: "'Breathtaking', 'out of this world', 'a hidden gem' — these make stories vivid." },
    ],
  },
  {
    week: 12, title: 'Tech & Review', focus: '科技话题 + 全面复习',
    topics: ['social-media', 'smartphones', 'apps-tools', 'ai-trends', 'healthy-eating', 'extreme-weather'],
    days: [
      { day: 1, task: "Learn 5 sentences about social media. Practice: 'mindless scrolling', 'highlight reel', 'social media detox'.", tip: "Everyone relates to these — they're great for casual conversations." },
      { day: 2, task: "Learn 5 sentences about AI and tech. Practice: 'double-edged sword', 'What's your take on...?'", tip: "'What's your take on...?' is an excellent, respectful way to ask opinions." },
      { day: 3, task: "Review all 45 topics. Flip through every topic page and check what you remember.", tip: "You've covered ~500 sentences. Even remembering half of them is a huge achievement." },
      { day: 4, task: "Big flashcard session: practice ALL sentences. Focus on your weakest topics.", tip: "Use the favorites feature — heart the sentences you still struggle with." },
      { day: 5, task: "Free speaking marathon: talk for 10 minutes non-stop. Switch topics every 2 minutes.", tip: "Record the whole thing. You'll be amazed at how much you can say now vs 12 weeks ago." },
      { day: 6, task: "Mock English corner: simulate 5 different small talk conversations.", tip: "Topics: introduction → weather → hobbies → food → travel. The classic small talk chain." },
      { day: 7, task: "🎉 Congratulations! Go to an actual English corner and talk to real people.", tip: "You've built the foundation. Now go use it. Remember: perfect grammar doesn't matter — communication does." },
    ],
  },
];
