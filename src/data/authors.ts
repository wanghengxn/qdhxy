export interface Author {
  name: string;
  role: string;
}

/**
 * 文章作者配置。
 * 新增作者时在此登记 key，并在文章 frontmatter 中引用。
 */
export const authors: Record<string, Author> = {
  wanghengxian: {
    name: '王恒先',
    role: '资深 SEO 专家 / 资深全栈开发',
  },
};

export const getAuthor = (key: string): Author =>
  authors[key] ?? { name: key, role: '' };
