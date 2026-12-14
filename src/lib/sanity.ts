import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import { toHTML } from '@portabletext/to-html';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';
const apiVersion = import.meta.env.PUBLIC_SANITY_API_VERSION || '2026-12-01';

export const sanityClient = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export function urlFor(source: any) {
  return builder ? builder.image(source) : null;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  category: 'tech' | 'guide' | 'company';
  readTime: number;
  publishedAt: string;
  excerpt: string;
  mainImage?: any;
  body?: any[];
}

export const CATEGORY_LABELS: Record<string, string> = {
  tech: 'Công nghệ',
  guide: 'Chuyên môn',
  company: 'MK Life',
};

export function formatDateVi(isoDate: string): string {
  const d = new Date(isoDate);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}

export function renderPortableText(blocks: any[] = []): string {
  if (!blocks || !blocks.length) return '';
  return toHTML(blocks, {
    components: {
      types: {
        image: ({ value }) => {
          const imgUrl = urlFor(value)?.width(960).auto('format').url();
          if (!imgUrl) return '';
          return `<figure class="article-figure"><img src="${imgUrl}" alt="${value.alt || ''}" loading="lazy" /></figure>`;
        },
      },
    },
  });
}

/* Fallback 3 bài mẫu từ Landing Page khi chưa kết nối Sanity Project ID */
const FALLBACK_POSTS: BlogPost[] = [
  {
    _id: 'fallback-1',
    title: '5 xu hướng website giúp doanh nghiệp tăng tỷ lệ chuyển đổi trong năm tới',
    slug: '5-xu-huong-website-tang-ty-le-chuyen-doi',
    category: 'tech',
    readTime: 6,
    publishedAt: '2026-11-28T09:00:00Z',
    excerpt:
      'Từ trải nghiệm AI cá nhân hóa đến Core Web Vitals: những thay đổi thực tế giúp website nhanh hơn, dễ dùng hơn và hiệu quả hơn.',
    body: [
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Tốc độ tải trang dưới 1.5s, kiến trúc Mobile-First và cá nhân hóa hành trình người dùng đang là 3 yếu tố quyết định trực tiếp đến tỷ lệ chuyển đổi của website doanh nghiệp.',
          },
        ],
      },
    ],
  },
  {
    _id: 'fallback-2',
    title: 'Checklist tối ưu Core Web Vitals trước khi ra mắt website',
    slug: 'checklist-toi-uu-core-web-vitals',
    category: 'guide',
    readTime: 5,
    publishedAt: '2026-11-20T09:00:00Z',
    excerpt:
      'Quy trình kiểm tra tốc độ, hình ảnh, font chữ và trải nghiệm tương tác ngay từ giai đoạn phát triển.',
    body: [
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Kiểm soát LCP, INP và CLS ngay từ giai đoạn thiết kế hệ thống giúp website đạt điểm 98+ PageSpeed mà không cần vá lỗi sau khi golive.',
          },
        ],
      },
    ],
  },
  {
    _id: 'fallback-3',
    title: 'Ngày đào tạo nội bộ: Xây dựng website có tư duy sản phẩm',
    slug: 'ngay-dao-tao-noi-bo-tu-duy-san-pham',
    category: 'company',
    readTime: 4,
    publishedAt: '2026-11-14T09:00:00Z',
    excerpt:
      'Team Design và Development cùng workshop quy trình UX, xây Design System và kiểm thử trải nghiệm thật.',
    body: [
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Buổi workshop kết nối đội ngũ UI/UX và Frontend nhằm đồng bộ 3-Tier Design Tokens và chuẩn hóa quy trình kiểm thử trên thiết bị thật.',
          },
        ],
      },
    ],
  },
  {
    _id: 'fallback-4',
    title: 'Cách xây dựng hệ thống Design System cho website doanh nghiệp',
    slug: 'xay-dung-design-system-cho-website',
    category: 'guide',
    readTime: 7,
    publishedAt: '2026-11-08T09:00:00Z',
    excerpt:
      'Thiết lập màu sắc, kiểu chữ, component và quy tắc tương tác để website nhất quán, dễ mở rộng.',
  },
  {
    _id: 'fallback-5',
    title: 'Tối ưu trải nghiệm Mobile-First cho website thương hiệu',
    slug: 'toi-uu-trai-nghiem-mobile-first',
    category: 'tech',
    readTime: 5,
    publishedAt: '2026-11-02T09:00:00Z',
    excerpt:
      'Các nguyên tắc bố cục, tốc độ tương tác và điều hướng cần ưu tiên trên thiết bị di động.',
  },
  {
    _id: 'fallback-6',
    title: 'Giao lưu kỹ thuật: Team MK Media chia sẻ bài học sau dự án',
    slug: 'team-mk-media-chia-se-bai-hoc-du-an',
    category: 'company',
    readTime: 4,
    publishedAt: '2026-10-26T09:00:00Z',
    excerpt:
      'Nhìn lại quá trình triển khai, phối hợp liên phòng ban và các bài học rút ra sau mỗi sản phẩm.',
  },
];

export async function getLatestPosts(limit = 3): Promise<BlogPost[]> {
  if (!sanityClient) return FALLBACK_POSTS.slice(0, limit);
  try {
    const posts = await sanityClient.fetch<BlogPost[]>(
      `*[_type == "post"] | order(publishedAt desc)[0...$limit]{
        _id,
        title,
        "slug": slug.current,
        category,
        readTime,
        publishedAt,
        excerpt,
        mainImage
      }`,
      { limit }
    );
    return posts.length > 0 ? posts : FALLBACK_POSTS.slice(0, limit);
  } catch {
    return FALLBACK_POSTS.slice(0, limit);
  }
}

export async function getAllPosts(): Promise<BlogPost[]> {
  if (!sanityClient) return FALLBACK_POSTS;
  try {
    const posts = await sanityClient.fetch<BlogPost[]>(
      `*[_type == "post"] | order(publishedAt desc){
        _id,
        title,
        "slug": slug.current,
        category,
        readTime,
        publishedAt,
        excerpt,
        mainImage
      }`
    );
    return posts.length > 0 ? posts : FALLBACK_POSTS;
  } catch {
    return FALLBACK_POSTS;
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!sanityClient) {
    return FALLBACK_POSTS.find((p) => p.slug === slug) || null;
  }
  try {
    const post = await sanityClient.fetch<BlogPost | null>(
      `*[_type == "post" && slug.current == $slug][0]{
        _id,
        title,
        "slug": slug.current,
        category,
        readTime,
        publishedAt,
        excerpt,
        mainImage,
        body
      }`,
      { slug }
    );
    return post || FALLBACK_POSTS.find((p) => p.slug === slug) || null;
  } catch {
    return FALLBACK_POSTS.find((p) => p.slug === slug) || null;
  }
}