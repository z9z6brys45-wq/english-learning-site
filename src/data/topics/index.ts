import type { Topic } from '../../types';
import { aboutMeTopics } from './about-me';
import { dailyLifeTopics } from './daily-life';
import { hobbiesTopics } from './hobbies';
import { workStudyTopics } from './work-study';
import { weatherTopics } from './weather';
import { fashionTopics } from './fashion';
import { sportsTopics } from './sports';
import { foodTopics } from './food';
import { travelTopics } from './travel';
import { techTopics } from './tech';

export const allTopics: Topic[] = [
  ...aboutMeTopics,
  ...dailyLifeTopics,
  ...hobbiesTopics,
  ...workStudyTopics,
  ...weatherTopics,
  ...fashionTopics,
  ...sportsTopics,
  ...foodTopics,
  ...travelTopics,
  ...techTopics,
];

export function getTopicById(id: string): Topic | undefined {
  return allTopics.find(t => t.id === id);
}

export function getTopicsByCategory(category: string): Topic[] {
  return allTopics.filter(t => t.category === category);
}

export { aboutMeTopics, dailyLifeTopics, hobbiesTopics, workStudyTopics, weatherTopics, fashionTopics, sportsTopics, foodTopics, travelTopics, techTopics };
