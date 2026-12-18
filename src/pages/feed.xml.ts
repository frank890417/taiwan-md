import { readdir, readFile } from 'fs/promises';
import { resolve, join, basename } from 'path';
import matter from 'gray-matter';
import { CONTENT_CATEGORY_FOLDERS } from '../config/categories.mjs';
import { canonicalUrl } from '../utils/share-url';

// RSS Feed generation for Taiwan.md
export async function GET() {
  const siteUrl = 'https://taiwan.md';

  // 分類 slug ↔ 資料夾：src/config/categories.mjs。about 不是內容分類，不進 RSS。
  // 2026-12-02 前的手抄表漏了 politics，政治類文章一直不在 RSS 裡。
  const categoryMapping: Record<string, string> = CONTENT_CATEGORY_FOLDERS;

  const allArticles: any[] = [];

  // Collect all articles
  for (const [categorySlug, folderName] of Object.entries(categoryMapping)) {
    try {
      const folderPath = resolve(process.cwd(), 'knowledge', folderName);
      const files = await readdir(folderPath);
      const markdownFiles = files.filter(
        (file) => file.endsWith('.md') && !file.startsWith('_'),
      );

      for (const file of markdownFiles) {
        try {
          const filePath = join(folderPath, file);
          const fileContent = await readFile(filePath, 'utf-8');
          const { data: frontmatter, content } = matter(fileContent);

          const slug = basename(file, '.md');
          const title = frontmatter.title || slug;
          const description =
            frontmatter.description ||
            content.substring(0, 200).replace(/[\n\r]/g, ' ') + '...';
          const pubDate = frontmatter.date
            ? new Date(frontmatter.date)
            : new Date();
          // guid 維持原本的原始中文寫法：改了它，訂閱器會把每一篇都當新文章再推一次。
          const guid = `${siteUrl}/${categorySlug}/${slug}`;
          // link 是讀者（與接 RSS 自動轉貼的服務）真的會拿去用的網址，要跟 canonical
          // 同形：percent-encoded、有結尾斜線。原始中文網址貼到 X、Threads 會斷在
          // 第一個中文字（reports/share-copy-ux-2026-12-10.md）。
          const link = canonicalUrl(`/${categorySlug}/${slug}/`);

          allArticles.push({
            title,
            description,
            link,
            pubDate: pubDate.toUTCString(),
            category: categorySlug,
            guid,
          });
        } catch (err) {
          console.log(`Error processing file ${file}:`, String(err));
        }
      }
    } catch (err) {
      console.log(`Error processing category ${categorySlug}:`, String(err));
    }
  }

  // Sort by publication date (newest first)
  allArticles.sort(
    (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime(),
  );

  // Take latest 50 articles
  const latestArticles = allArticles.slice(0, 50);

  // 頻道的更新時間用「最新一篇的日期」，不用建置當下的時間：
  // 內容沒變時，同一個 commit 建兩次要得到一模一樣的 feed.xml。
  const channelDate = latestArticles[0]?.pubDate ?? new Date().toUTCString();

  // Generate RSS XML
  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Taiwan.md - 台灣知識庫</title>
    <description>讓全世界完整認識台灣 - 開源台灣知識庫，蒐集關於台灣的政治、經濟、文化、歷史、地理等各方面知識。</description>
    <link>${siteUrl}</link>
    <language>zh-TW</language>
    <lastBuildDate>${channelDate}</lastBuildDate>
    <pubDate>${channelDate}</pubDate>
    <managingEditor>taiwanmd@monoame.com (Taiwan.md)</managingEditor>
    <webMaster>taiwanmd@monoame.com (Taiwan.md)</webMaster>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${siteUrl}/images/taiwan-social.jpg</url>
      <title>Taiwan.md - 台灣知識庫</title>
      <link>${siteUrl}</link>
    </image>
${latestArticles
  .map(
    (article) => `    <item>
      <title><![CDATA[${article.title}]]></title>
      <description><![CDATA[${article.description}]]></description>
      <link>${article.link}</link>
      <guid isPermaLink="true">${article.guid}</guid>
      <pubDate>${article.pubDate}</pubDate>
      <category>${article.category}</category>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
