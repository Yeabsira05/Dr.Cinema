export type LetterSection<T> = {
  title: string;
  data: T[];
};

export function groupByFirstLetter<T>(
  items: T[],
  getName: (item: T) => string,
): LetterSection<T>[] {
  const sorted = [...items].sort((a, b) =>
    getName(a).localeCompare(getName(b), 'is'),
  );

  const sections: LetterSection<T>[] = [];

  for (const item of sorted) {
    const letter = getName(item).charAt(0).toLocaleUpperCase('is');
    const last = sections[sections.length - 1];

    if (last?.title === letter) {
      last.data.push(item);
    } else {
      sections.push({ title: letter, data: [item] });
    }
  }

  return sections;
}
