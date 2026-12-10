export interface Article {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  author: string;
}

export const articles: Article[] = [
  {
    id: 1,
    title: "Что такое JavaScript?",
    slug: "what-is-javascript",
    description: "Знакомство с JavaScript",
    content: "JavaScript — популярный язык программирования.",
    author: "Иван Иванов",
  },
  {
    id: 2,
    title: "Основы HTML",
    slug: "html-basics",
    description: "Изучаем основы HTML",
    content: "HTML используется для создания структуры веб-страниц.",
    author: "Петр Петров",
  },
  {
    id: 3,
    title: "Основы CSS",
    slug: "css-basics",
    description: "Знакомство с CSS",
    content: "CSS отвечает за стилизацию веб-страниц.",
    author: "Алексей Смирнов",
  },
  {
    id: 4,
    title: "Что такое React?",
    slug: "what-is-react",
    description: "Знакомство с библиотекой React",
    content: "React — библиотека для создания интерфейсов.",
    author: "Анна Ким",
  },
  {
    id: 5,
    title: "Работа с массивами",
    slug: "working-with-arrays",
    description: "Методы работы с массивами",
    content: "JavaScript предоставляет множество методов массивов.",
    author: "Иван Иванов",
  },
  ...Array.from({ length: 15 }, (_, index): Article => ({
    id: index + 6,
    title: `Статья номер ${index + 6}`,
    slug: `article-${index + 6}`,
    description: `Описание статьи номер ${index + 6}`,
    content: `Содержание статьи номер ${index + 6}`,
    author: "Автор",
  })),
];



// Получить все статьи
export const getArticles = async (query : string | undefined): Promise<Article[]> => {
  return new Promise<Article[]>((resolve) => {
    setTimeout(() => {
      resolve(query?.trim() ?articles.filter((art) => art.title.toLocaleLowerCase().includes(query.toLocaleLowerCase())) : articles);
    }, 1500);
  });
};

// Получить статью по slug
export const getArticleBySlug = async (
  slug: string
): Promise<Article> => {
  return new Promise<Article>((resolve, reject) => {
    setTimeout(() => {
      const article = articles.find(
        (article) => article.slug === slug
      );

      if (article) {
        resolve(article);
      } else {
        reject(new Error("Статья не найдена"));
      }
    }, 1500);
  });
};