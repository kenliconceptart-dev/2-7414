import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Sparkles, Copy, Check, TrendingUp, Grid3x3, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiClient } from "@/lib/api-client";
import { siteConfig } from "@/config";
import { Skeleton } from "@/components/ui/skeleton";

interface Category {
  id: number;
  name: string;
  nameEn: string;
  slug: string;
  description: string | null;
  icon: string | null;
}

interface Prompt {
  id: number;
  title: string;
  titleEn: string | null;
  description: string;
  prompt: string;
  categoryId: number;
  tags: string;
  featured: boolean;
  views: number;
  copies: number;
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const { data: stats } = useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const res = await apiClient.prompts.stats.$get();
      if (!res.ok) throw new Error("Failed to fetch stats");
      return res.json();
    },
  });

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await apiClient.prompts.categories.$get();
      if (!res.ok) throw new Error("Failed to fetch categories");
      return res.json();
    },
  });

  const { data: promptsData, isLoading } = useQuery({
    queryKey: ["prompts", selectedCategory, searchQuery],
    queryFn: async () => {
      const params: Record<string, string> = {};
      if (selectedCategory) params.categoryId = selectedCategory.toString();
      if (searchQuery) params.search = searchQuery;
      params.limit = "50";
      
      const res = await apiClient.prompts.$get({ query: params });
      if (!res.ok) throw new Error("Failed to fetch prompts");
      return res.json();
    },
  });

  const handleCopy = async (prompt: string, id: number) => {
    await navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    await apiClient.prompts[":id"].copy.$post({ param: { id: id.toString() } });
    setTimeout(() => setCopiedId(null), 2000);
  };

  useEffect(() => {
    document.title = `${siteConfig.name} - ${siteConfig.tagline}`;
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-pink-500/10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
        
        <div className="relative">
          <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-purple-500" />
                  <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    {siteConfig.name}
                  </h1>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="secondary" className="hidden sm:flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    {stats?.totalPrompts || 0}+ 提示词
                  </Badge>
                  <Badge variant="secondary" className="hidden sm:flex items-center gap-1">
                    <Grid3x3 className="h-3 w-3" />
                    {stats?.totalCategories || 0}+ 类别
                  </Badge>
                </div>
              </div>
            </div>
          </header>

          <section className="container mx-auto px-4 py-16 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent">
                  {siteConfig.tagline}
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {siteConfig.description}
              </p>
              
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="搜索提示词、风格、标签..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-lg border-2 focus:border-purple-500 transition-colors"
                />
              </div>

              <div className="flex flex-wrap gap-2 justify-center pt-4">
                {categoriesData?.categories.slice(0, 8).map((cat: Category) => (
                  <Button
                    key={cat.id}
                    variant={selectedCategory === cat.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                    className="transition-all"
                  >
                    {cat.icon && <span className="mr-1">{cat.icon}</span>}
                    {cat.name}
                  </Button>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-2">所有分类</h3>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(null)}
            >
              全部
            </Button>
            {categoriesData?.categories.map((cat: Category) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.icon && <span className="mr-1">{cat.icon}</span>}
                {cat.name}
              </Button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full mt-2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promptsData?.prompts.map((prompt: Prompt) => (
              <Card 
                key={prompt.id} 
                className="group hover:shadow-lg transition-all duration-300 hover:border-purple-500/50 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="relative">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">{prompt.title}</CardTitle>
                    {prompt.featured && (
                      <Badge variant="secondary" className="shrink-0">
                        <Sparkles className="h-3 w-3 mr-1" />
                        精选
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="line-clamp-2">{prompt.description}</CardDescription>
                </CardHeader>
                <CardContent className="relative space-y-4">
                  <div className="relative bg-muted/50 rounded-lg p-3 font-mono text-sm">
                    <div className="line-clamp-3 text-foreground/80">{prompt.prompt}</div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {prompt.tags.split(",").slice(0, 4).map((tag: string, idx: number) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag.trim()}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {prompt.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <Copy className="h-3 w-3" />
                        {prompt.copies}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      variant={copiedId === prompt.id ? "secondary" : "default"}
                      onClick={() => handleCopy(prompt.prompt, prompt.id)}
                      className="transition-all"
                    >
                      {copiedId === prompt.id ? (
                        <>
                          <Check className="h-4 w-4 mr-1" />
                          已复制
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 mr-1" />
                          复制
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {promptsData?.prompts.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <Sparkles className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">未找到提示词</h3>
            <p className="text-muted-foreground">尝试调整搜索条件或分类</p>
          </div>
        )}
      </section>

      <footer className="border-t border-border/40 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>© 2024 {siteConfig.name}. 持续更新中...</p>
        </div>
      </footer>
    </div>
  );
}
