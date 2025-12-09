import { createDb } from "../worker/db";
import { categories, prompts } from "../worker/db/schema";

const seedCategories = [
  { name: "写实人物", nameEn: "Realistic Portrait", slug: "realistic-portrait", description: "真实感人物肖像画风格", icon: "👤" },
  { name: "奇幻风景", nameEn: "Fantasy Landscape", slug: "fantasy-landscape", description: "魔幻梦幻的景观场景", icon: "🏔️" },
  { name: "赛博朋克", nameEn: "Cyberpunk", slug: "cyberpunk", description: "未来科技霓虹风格", icon: "🤖" },
  { name: "日式动漫", nameEn: "Anime", slug: "anime", description: "日本动漫画风", icon: "🎨" },
  { name: "水彩画", nameEn: "Watercolor", slug: "watercolor", description: "柔和水彩艺术风格", icon: "🎨" },
  { name: "油画", nameEn: "Oil Painting", slug: "oil-painting", description: "经典油画风格", icon: "🖼️" },
  { name: "极简主义", nameEn: "Minimalism", slug: "minimalism", description: "简约现代设计", icon: "⬜" },
  { name: "蒸汽朋克", nameEn: "Steampunk", slug: "steampunk", description: "维多利亚蒸汽时代", icon: "⚙️" },
  { name: "科幻", nameEn: "Sci-Fi", slug: "sci-fi", description: "科幻未来风格", icon: "🚀" },
  { name: "哥特风", nameEn: "Gothic", slug: "gothic", description: "黑暗哥特艺术", icon: "🦇" },
  { name: "漫画插图", nameEn: "Comic Illustration", slug: "comic-illustration", description: "漫画书风格插图", icon: "📚" },
  { name: "3D渲染", nameEn: "3D Render", slug: "3d-render", description: "三维渲染效果", icon: "💎" },
  { name: "像素艺术", nameEn: "Pixel Art", slug: "pixel-art", description: "复古像素风格", icon: "🎮" },
  { name: "抽象艺术", nameEn: "Abstract", slug: "abstract", description: "抽象表现主义", icon: "🌀" },
  { name: "波普艺术", nameEn: "Pop Art", slug: "pop-art", description: "流行艺术风格", icon: "🎭" },
  { name: "超现实", nameEn: "Surrealism", slug: "surrealism", description: "超现实主义艺术", icon: "🌙" },
  { name: "中国水墨", nameEn: "Chinese Ink", slug: "chinese-ink", description: "传统中国水墨画", icon: "🖌️" },
  { name: "建筑设计", nameEn: "Architecture", slug: "architecture", description: "建筑与空间设计", icon: "🏛️" },
  { name: "产品设计", nameEn: "Product Design", slug: "product-design", description: "工业产品设计", icon: "📱" },
  { name: "时尚摄影", nameEn: "Fashion Photography", slug: "fashion-photography", description: "时尚摄影风格", icon: "📸" },
  { name: "电影质感", nameEn: "Cinematic", slug: "cinematic", description: "电影般的视觉效果", icon: "🎬" },
  { name: "印象派", nameEn: "Impressionism", slug: "impressionism", description: "印象派艺术风格", icon: "🌅" },
];

const seedPrompts = [
  {
    title: "赛博朋克城市街景",
    titleEn: "Cyberpunk City Street",
    description: "霓虹灯闪烁的未来都市，充满科技感和神秘氛围",
    prompt: "cyberpunk city street at night, neon lights, rain-soaked pavement, flying cars, holographic advertisements, futuristic architecture, cinematic lighting, highly detailed, 8k",
    categoryId: 3,
    tags: "赛博朋克,城市,夜景,霓虹灯,科幻",
    featured: true,
  },
  {
    title: "写实女性肖像",
    titleEn: "Realistic Female Portrait",
    description: "超高清写实人物肖像，细腻的皮肤质感和光影效果",
    prompt: "professional portrait photography, beautiful woman, natural lighting, soft focus, detailed skin texture, brown eyes, gentle smile, studio photography, 85mm lens, shallow depth of field, 4k",
    categoryId: 1,
    tags: "人物,肖像,写实,摄影,女性",
    featured: true,
  },
  {
    title: "奇幻森林仙境",
    titleEn: "Fantasy Forest Wonderland",
    description: "魔法森林中的梦幻场景，神秘而美丽",
    prompt: "enchanted forest, magical atmosphere, glowing mushrooms, fairy lights, ancient trees, mystical fog, vibrant colors, fantasy landscape, detailed foliage, epic composition, 8k",
    categoryId: 2,
    tags: "奇幻,森林,魔法,风景,自然",
    featured: true,
  },
  {
    title: "日式动漫少女",
    titleEn: "Anime Girl Character",
    description: "精美的日式动漫风格角色设计",
    prompt: "anime style, beautiful girl character, detailed eyes, colorful hair, school uniform, cherry blossoms background, soft lighting, manga art style, high quality illustration, trending on pixiv",
    categoryId: 4,
    tags: "动漫,少女,二次元,日系,插图",
    featured: true,
  },
  {
    title: "水彩花卉",
    titleEn: "Watercolor Flowers",
    description: "柔美的水彩画风格花卉作品",
    prompt: "watercolor painting, delicate flowers, soft pastel colors, flowing brushstrokes, botanical illustration, white background, artistic composition, gentle lighting, high resolution",
    categoryId: 5,
    tags: "水彩,花卉,植物,艺术,柔和",
    featured: false,
  },
  {
    title: "古典油画风景",
    titleEn: "Classical Oil Landscape",
    description: "经典欧洲油画风格的风景作品",
    prompt: "classical oil painting, european countryside, rolling hills, golden hour lighting, impressionist style, thick brushstrokes, museum quality, landscape masterpiece, warm color palette, detailed",
    categoryId: 6,
    tags: "油画,风景,古典,欧洲,艺术",
    featured: false,
  },
  {
    title: "极简建筑",
    titleEn: "Minimalist Architecture",
    description: "现代简约建筑摄影风格",
    prompt: "minimalist architecture photography, clean lines, geometric shapes, white walls, natural light, modern design, architectural digest style, professional photography, high contrast, 4k",
    categoryId: 7,
    tags: "建筑,极简,现代,几何,摄影",
    featured: false,
  },
  {
    title: "蒸汽朋克机械",
    titleEn: "Steampunk Machinery",
    description: "维多利亚时代的蒸汽机械装置",
    prompt: "steampunk machinery, brass gears, copper pipes, victorian era, mechanical design, detailed craftsmanship, industrial aesthetic, vintage technology, warm lighting, intricate details, 8k",
    categoryId: 8,
    tags: "蒸汽朋克,机械,维多利亚,工业,复古",
    featured: false,
  },
  {
    title: "科幻太空站",
    titleEn: "Sci-Fi Space Station",
    description: "未来科幻风格的太空基地",
    prompt: "futuristic space station, sci-fi architecture, high-tech interior, glowing control panels, zero gravity environment, stars in background, cinematic lighting, concept art, detailed, 8k",
    categoryId: 9,
    tags: "科幻,太空,未来,空间站,概念艺术",
    featured: false,
  },
  {
    title: "哥特式教堂",
    titleEn: "Gothic Cathedral",
    description: "神秘黑暗的哥特式建筑",
    prompt: "gothic cathedral interior, stained glass windows, dramatic lighting, dark atmosphere, stone architecture, religious art, detailed carvings, mysterious ambiance, high ceiling, epic composition",
    categoryId: 10,
    tags: "哥特,教堂,建筑,黑暗,神秘",
    featured: false,
  },
  {
    title: "漫画风超级英雄",
    titleEn: "Comic Book Superhero",
    description: "经典漫画书风格的超级英雄",
    prompt: "comic book style superhero, dynamic pose, vibrant colors, halftone dots, bold outlines, action scene, dramatic composition, ink illustration, marvel style, professional comic art",
    categoryId: 11,
    tags: "漫画,超级英雄,动作,插图,美漫",
    featured: false,
  },
  {
    title: "3D产品渲染",
    titleEn: "3D Product Render",
    description: "高质量的三维产品展示",
    prompt: "3d product render, sleek modern design, metallic surface, studio lighting, clean background, photorealistic, commercial photography style, octane render, 8k, sharp details",
    categoryId: 12,
    tags: "3D,产品,渲染,设计,写实",
    featured: false,
  },
  {
    title: "复古像素游戏",
    titleEn: "Retro Pixel Game",
    description: "8位或16位复古游戏风格",
    prompt: "pixel art game scene, 16-bit style, retro gaming aesthetic, colorful pixels, nostalgic atmosphere, video game character, detailed sprite work, classic gaming style",
    categoryId: 13,
    tags: "像素,游戏,复古,8bit,16bit",
    featured: false,
  },
  {
    title: "抽象几何",
    titleEn: "Abstract Geometry",
    description: "现代抽象几何艺术作品",
    prompt: "abstract geometric art, vibrant colors, modern composition, bold shapes, contemporary design, digital art, minimalist style, artistic expression, high contrast, 4k",
    categoryId: 14,
    tags: "抽象,几何,现代,艺术,设计",
    featured: false,
  },
  {
    title: "波普艺术人物",
    titleEn: "Pop Art Portrait",
    description: "安迪·沃霍尔风格的波普艺术",
    prompt: "pop art portrait, bright colors, andy warhol style, bold graphics, screen print effect, vibrant composition, celebrity portrait, retro aesthetic, high contrast, modern art",
    categoryId: 15,
    tags: "波普,人物,艺术,现代,色彩",
    featured: false,
  },
  {
    title: "超现实梦境",
    titleEn: "Surreal Dreamscape",
    description: "达利风格的超现实主义场景",
    prompt: "surrealist dreamscape, salvador dali style, melting clocks, impossible architecture, dream-like atmosphere, symbolic elements, artistic composition, detailed painting, museum quality",
    categoryId: 16,
    tags: "超现实,梦境,艺术,象征,达利",
    featured: false,
  },
  {
    title: "中国山水画",
    titleEn: "Chinese Landscape Painting",
    description: "传统中国水墨山水画",
    prompt: "traditional chinese ink painting, mountain landscape, misty atmosphere, bamboo trees, flowing water, calligraphy, zen aesthetic, brush strokes, black and white, artistic composition",
    categoryId: 17,
    tags: "中国画,水墨,山水,禅意,传统",
    featured: false,
  },
  {
    title: "现代建筑摄影",
    titleEn: "Modern Architecture Photo",
    description: "当代建筑摄影作品",
    prompt: "modern architecture photography, glass facade, contemporary building, blue sky, symmetrical composition, professional photography, architectural design, clean lines, urban landscape, 8k",
    categoryId: 18,
    tags: "建筑,现代,摄影,城市,设计",
    featured: false,
  },
  {
    title: "工业产品设计",
    titleEn: "Industrial Product Design",
    description: "现代工业产品设计展示",
    prompt: "industrial product design, sleek form, functional aesthetic, minimalist style, professional rendering, studio shot, modern materials, ergonomic design, clean presentation, 4k",
    categoryId: 19,
    tags: "产品,设计,工业,现代,简约",
    featured: false,
  },
  {
    title: "时尚摄影大片",
    titleEn: "Fashion Editorial Photo",
    description: "高端时尚杂志摄影风格",
    prompt: "high fashion editorial photography, model in designer clothing, dramatic lighting, vogue style, professional makeup, elegant pose, luxury fashion, studio photography, 8k, highly detailed",
    categoryId: 20,
    tags: "时尚,摄影,模特,杂志,高级",
    featured: false,
  },
  {
    title: "电影级场景",
    titleEn: "Cinematic Scene",
    description: "电影般的视觉效果和氛围",
    prompt: "cinematic scene, movie quality, dramatic lighting, anamorphic lens, film grain, color grading, epic composition, blockbuster style, atmospheric, highly detailed, 8k",
    categoryId: 21,
    tags: "电影,场景,氛围,视觉,史诗",
    featured: true,
  },
  {
    title: "印象派花园",
    titleEn: "Impressionist Garden",
    description: "莫奈风格的印象派花园",
    prompt: "impressionist garden painting, monet style, water lilies, dappled sunlight, loose brushstrokes, soft colors, outdoor scene, french impressionism, artistic composition, museum quality",
    categoryId: 22,
    tags: "印象派,花园,莫奈,艺术,绘画",
    featured: false,
  },
];

async function seedDatabase(d1: D1Database) {
  console.log("Starting database seeding...");
  const db = createDb(d1);

  console.log("Clearing existing data...");
  await db.delete(prompts);
  await db.delete(categories);

  console.log("Inserting categories...");
  for (const category of seedCategories) {
    await db.insert(categories).values({
      ...category,
      createdAt: new Date(),
    });
  }

  console.log("Inserting prompts...");
  for (const prompt of seedPrompts) {
    await db.insert(prompts).values({
      ...prompt,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  console.log("Database seeding completed!");
  console.log(`Inserted ${seedCategories.length} categories and ${seedPrompts.length} prompts`);
}

export { seedDatabase };
