import { ch1 } from './ch1.js';
import { ch2 } from './ch2.js';
import { ch3 } from './ch3.js';
import { ch4 } from './ch4.js';
import { ch5 } from './ch5.js';
import { glossary } from './glossary.js';

export const chapters = [ch1, ch2, ch3, ch4, ch5];
export { glossary };

export function getAllSections() {
  return chapters.flatMap((ch) =>
    ch.sections.map((sec) => ({
      chapterId: ch.id,
      chapterNumber: ch.number,
      chapterTitle: ch.title,
      ...sec,
    }))
  );
}

export function getChapter(id) {
  return chapters.find((c) => c.id === id) || chapters[0];
}
