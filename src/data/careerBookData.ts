import { CHAPTER_1_TO_2_ROLES } from './careerChapters/ch1_2';
import { CHAPTER_3_TO_4_ROLES } from './careerChapters/ch3_4';
import { CHAPTER_5_TO_6_ROLES } from './careerChapters/ch5_6';
import { CHAPTER_7_TO_8_ROLES } from './careerChapters/ch7_8';
import { EXTRA_FACTORY_ROLES } from './careerChapters/ch9_extra';
import { INTERVIEW_GUIDES_PART_1 } from './careerChapters/interviewGuidesPart1';
import { INTERVIEW_GUIDES_PART_2 } from './careerChapters/interviewGuidesPart2';
import { INTERVIEW_GUIDES_PART_3 } from './careerChapters/interviewGuidesPart3';
import type { CareerRoleEntry, RoleInterviewGuide } from './careerBookTypes';

export type {
  CareerChapterId,
  CareerRoleEntry,
  RoleInterviewGuide,
  RoleKeyResponsibility,
  RoleInterviewQA,
} from './careerBookTypes';
export { CAREER_CHAPTERS } from './careerBookTypes';

export const ROLE_INTERVIEW_GUIDES: Record<string, RoleInterviewGuide> = {
  ...INTERVIEW_GUIDES_PART_1,
  ...INTERVIEW_GUIDES_PART_2,
  ...INTERVIEW_GUIDES_PART_3,
};

const BASE_CAREER_BOOK_ROLES: CareerRoleEntry[] = [
  ...CHAPTER_1_TO_2_ROLES,
  ...CHAPTER_3_TO_4_ROLES,
  ...CHAPTER_5_TO_6_ROLES,
  ...CHAPTER_7_TO_8_ROLES,
  ...EXTRA_FACTORY_ROLES,
];

export const CAREER_BOOK_ROLES: CareerRoleEntry[] = BASE_CAREER_BOOK_ROLES.map((role) => ({
  ...role,
  interviewGuide: ROLE_INTERVIEW_GUIDES[role.id] ?? role.interviewGuide,
}));
