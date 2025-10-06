import type { Group, User } from '../types';

export const GROUPS: Group[] = [
  { id: 1, name: 'Руководство' },
  { id: 2, name: 'Бухгалтерия' },
  { id: 3, name: 'Отдел кадров' },
  { id: 4, name: 'IT-отдел' },
  { id: 5, name: 'Маркетинг' },
];

const transliterateMap: { [key: string]: string } = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'yo',
  ж: 'zh',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'h',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'sch',
  ы: 'y',
  э: 'e',
  ю: 'yu',
  я: 'ya',
};

function transliterate(text: string): string {
  return text
    .split('')
    .map(char => transliterateMap[char] || char)
    .join('');
}

export const generateUsers = (): User[] => {
  const maleFirstNames = [
    'Алексей',
    'Иван',
    'Сергей',
    'Дмитрий',
    'Андрей',
    'Максим',
    'Александр',
    'Михаил',
    'Владимир',
    'Павел',
  ];
  const maleLastNames = [
    'Иванов',
    'Сидоров',
    'Смирнов',
    'Козлов',
    'Новиков',
    'Петров',
    'Соколов',
    'Морозов',
    'Волков',
    'Лебедев',
  ];

  const femaleFirstNames = [
    'Мария',
    'Елена',
    'Ольга',
    'Анна',
    'Наталья',
    'Екатерина',
    'Ирина',
    'Светлана',
    'Юлия',
    'Татьяна',
  ];
  const femaleLastNames = [
    'Петрова',
    'Кузнецова',
    'Попова',
    'Лебедева',
    'Новикова',
    'Смирнова',
    'Волкова',
    'Зайцева',
    'Павлова',
    'Семенова',
  ];

  const domains = ['mail.ru', 'gmail.com', 'yandex.ru', 'company.com'];

  const users: User[] = [];

  for (let i = 1; i <= 320; i++) {
    const isMale = Math.random() > 0.5;
    const firstNames = isMale ? maleFirstNames : femaleFirstNames;
    const lastNames = isMale ? maleLastNames : femaleLastNames;

    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

    const email = `${transliterate(firstName.toLowerCase())}.${transliterate(lastName.toLowerCase())}${i}@${
      domains[Math.floor(Math.random() * domains.length)]
    }`;

    const groupId =
      Math.random() > 0.15 ? GROUPS[Math.floor(Math.random() * GROUPS.length)].id : null;

    users.push({
      id: i,
      firstName,
      lastName,
      email,
      groupId,
    });
  }

  return users;
};
