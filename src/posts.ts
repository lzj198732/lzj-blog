export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  cover?: string;
  category?: string;
}

const modules = import.meta.glob('./posts/*.md', { eager: true });

export const posts: PostMeta[] = Object.entries(modules)
  .map(([path, mod]) => {
    const slug = path.split('/').pop()!.replace(/\.md$/, '');
    const fm = (mod as any).frontmatter;
    return {
      slug,
      title: fm.title,
      date: fm.date,
      description: fm.description,
      cover: fm.cover || '',
      category: fm.category || '',
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPostMeta(slug: string): PostMeta | undefined {
  return posts.find((p) => p.slug === slug);
}
