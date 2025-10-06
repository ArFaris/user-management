import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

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
  А: 'A',
  Б: 'B',
  В: 'V',
  Г: 'G',
  Д: 'D',
  Е: 'E',
  Ё: 'Yo',
  Ж: 'Zh',
  З: 'Z',
  И: 'I',
  Й: 'Y',
  К: 'K',
  Л: 'L',
  М: 'M',
  Н: 'N',
  О: 'O',
  П: 'P',
  Р: 'R',
  С: 'S',
  Т: 'T',
  У: 'U',
  Ф: 'F',
  Х: 'H',
  Ц: 'Ts',
  Ч: 'Ch',
  Ш: 'Sh',
  Щ: 'Sch',
  Ы: 'Y',
  Э: 'E',
  Ю: 'Yu',
  Я: 'Ya',
};

function transliterate(text: string): string {
  return text
    .split('')
    .map(char => transliterateMap[char] || char)
    .join('');
}

function generateUsers(groups: { id: number }[], count: number = 320) {
  const users = [];

  for (let i = 1; i <= count; i++) {
    const isMale = Math.random() > 0.5;
    const firstNames = isMale ? maleFirstNames : femaleFirstNames;
    const lastNames = isMale ? maleLastNames : femaleLastNames;

    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

    const email = `${transliterate(firstName.toLowerCase())}.${transliterate(lastName.toLowerCase())}${i}@${
      domains[Math.floor(Math.random() * domains.length)]
    }`;

    const groupId =
      Math.random() > 0.15 ? groups[Math.floor(Math.random() * groups.length)].id : null;

    users.push({
      firstName,
      lastName,
      email,
      groupId,
    });
  }

  return users;
}

async function main() {
  await prisma.user.deleteMany();
  await prisma.group.deleteMany();

  const groups = await Promise.all([
    prisma.group.create({ data: { name: 'Руководство' } }),
    prisma.group.create({ data: { name: 'Бухгалтерия' } }),
    prisma.group.create({ data: { name: 'Отдел кадров' } }),
    prisma.group.create({ data: { name: 'IT-отдел' } }),
    prisma.group.create({ data: { name: 'Маркетинг' } }),
  ]);

  const userData = generateUsers(groups, 320);

  const userPromises = userData.map(user =>
    prisma.user.create({
      data: user,
    })
  );

  const batchSize = 50;
  for (let i = 0; i < userPromises.length; i += batchSize) {
    const batch = userPromises.slice(i, i + batchSize);
    await Promise.all(batch);
  }

  const totalUsers = await prisma.user.count();
  const usersWithGroups = await prisma.user.count({
    where: { groupId: { not: null } },
  });
  const usersWithoutGroups = await prisma.user.count({
    where: { groupId: null },
  });

  console.log(
    `Database seeded successfully: ${totalUsers} users (${usersWithGroups} with groups, ${usersWithoutGroups} without groups)`
  );
}

main()
  .catch(e => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
