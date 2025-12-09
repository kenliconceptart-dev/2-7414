import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Sparkles, Copy, Check, TrendingUp, Grid3x3, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { siteConfig } from "@/config";
import { loadNeteaseProjects, loadStyleCategories, getUniqueProjects, getUniqueTypes, filterProjectsByProject, filterProjectsByType, searchProjects, searchStyleKeywords } from "@/lib/data-loader";
import type { TabType } from "@/types/data";

const imageMapping: Record<string, Record<string, string>> = {
  "暗黑破坏神": {
    "角色设计": "暗黑破坏神_角色设计.jpg",
    "场景设计": "暗黑破坏神_场景设计.jpg",
    "怪兽": "暗黑破坏神_怪兽.jpg",
    "半身像": "暗黑破坏神_半身像.jpg",
    "Npc生成": "暗黑破坏神_Npc生成.jpg",
    "坐骑": "暗黑破坏神_坐骑.jpg",
    "美宣": "暗黑破坏神_美宣.jpg"
  },
  "大话西游": {
    "角色设计": "大话西游_角色设计.jpg",
    "场景设计": "大话西游_场景设计.jpg",
    "怪兽": "大话西游_怪兽.jpg",
    "立绘": "大话西游_立绘.jpg",
    "Npc生成": "大话西游_Npc生成.jpg",
    "坐骑": "大话西游_坐骑.jpg",
    "美宣": "大话西游_美宣.jpg"
  }
};

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<TabType>("projects");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedStyleCategory, setSelectedStyleCategory] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const { data: neteaseData, isLoading: loadingProjects } = useQuery({
    queryKey: ["netease-projects"],
    queryFn: loadNeteaseProjects,
  });

  const { data: styleData, isLoading: loadingStyles } = useQuery({
    queryKey: ["style-categories"],
    queryFn: loadStyleCategories,
  });

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  useEffect(() => {
    document.title = `${siteConfig.name} - ${siteConfig.tagline}`;
  }, []);

  const filteredProjects = (() => {
    if (!neteaseData) return [];
    let filtered = neteaseData;
    if (selectedProject) {
      filtered = filterProjectsByProject(filtered, selectedProject);
    }
    if (selectedType) {
      filtered = filterProjectsByType(filtered, selectedType);
    }
    if (searchQuery) {
      filtered = searchProjects(filtered, searchQuery);
    }
    return filtered;
  })();

  const filteredStyles = (() => {
    if (!styleData) return {};
    let filtered = styleData;
    if (searchQuery) {
      filtered = searchStyleKeywords(filtered, searchQuery);
    }
    if (selectedStyleCategory) {
      return { [selectedStyleCategory]: filtered[selectedStyleCategory] || [] };
    }
    return filtered;
  })();

  const projects = neteaseData ? getUniqueProjects(neteaseData) : [];
  const types = neteaseData ? getUniqueTypes(neteaseData) : [];
  const styleCategories = styleData ? Object.keys(styleData) : [];

  const totalProjects = neteaseData?.length || 0;
  const totalStyleKeywords = styleData ? Object.values(styleData).reduce((sum, kws) => sum + kws.length, 0) : 0;
  const totalCategories = styleCategories.length;

  useEffect(() => {
    setSelectedProject(null);
    setSelectedType(null);
    setSelectedStyleCategory(null);
    setSearchQuery("");
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-50/50 via-blue-50/30 to-pink-50/50 dark:from-purple-950/20 dark:via-blue-950/20 dark:to-pink-950/20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        <div className="relative">
          <header className="border-b border-border/40 bg-background/95 backdrop-blur-md sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto px-4 py-4 sm:py-5">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent">
                      {siteConfig.name}
                    </h1>
                    <p className="text-xs text-muted-foreground hidden sm:block">{siteConfig.tagline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <Badge variant="secondary" className="flex items-center gap-1 px-3 py-1">
                    <TrendingUp className="h-3 w-3" />
                    <span className="text-xs font-medium">{totalProjects + totalStyleKeywords}+</span>
                  </Badge>
                  <Badge variant="secondary" className="flex items-center gap-1 px-3 py-1">
                    <Grid3x3 className="h-3 w-3" />
                    <span className="text-xs font-medium">{totalCategories}+</span>
                  </Badge>
                </div>
              </div>
            </div>
          </header>

          <section className="container mx-auto px-4 py-8 sm:py-12">
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground z-10" />
                <Input
                  placeholder="搜索项目、关键词、类型、风格..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 sm:h-14 text-base border-2 focus:border-purple-500 transition-all shadow-sm bg-background/80 backdrop-blur-sm"
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="container mx-auto px-4 pb-12">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabType)} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 h-12 p-1 bg-muted/50 backdrop-blur-sm">
            <TabsTrigger value="projects" className="text-base font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white">
              网易项目
            </TabsTrigger>
            <TabsTrigger value="styles" className="text-base font-medium data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white">
              风格类型
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-6 mt-8">
            {!selectedProject && (
              <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold">选择项目</h3>
                  <Badge variant="outline" className="text-sm">
                    {projects.length} 个项目
                  </Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {projects.map((project) => (
                    <Card 
                      key={project}
                      className="group cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border-2 hover:border-purple-500/50 overflow-hidden"
                      onClick={() => setSelectedProject(project)}
                    >
                      <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ImageIcon className="h-16 w-16 text-purple-400/50" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <h4 className="text-xl font-bold mb-1">{project}</h4>
                          <p className="text-sm text-muted-foreground">
                            {neteaseData?.filter(p => p.project === project).length} 个提示词
                          </p>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Sparkles className="h-4 w-4" />
                          <span>点击查看详情</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {selectedProject && (
              <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-1">{selectedProject}</h3>
                    <p className="text-muted-foreground">{filteredProjects.length} 个提示词</p>
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={() => setSelectedProject(null)}
                    className="gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    返回项目列表
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedType === null ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedType(null)}
                    className={selectedType === null ? "bg-gradient-to-r from-purple-500 to-blue-500" : ""}
                  >
                    全部类型
                  </Button>
                  {types.map((type) => (
                    <Button
                      key={type}
                      variant={selectedType === type ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedType(selectedType === type ? null : type)}
                      className={selectedType === type ? "bg-gradient-to-r from-purple-500 to-blue-500" : ""}
                    >
                      {type}
                    </Button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProjects.map((item, idx) => {
                    const imagePath = imageMapping[item.project]?.[item.type];
                    return (
                      <Card 
                        key={idx}
                        className="group hover:shadow-xl transition-all duration-300 hover:border-purple-500/50 overflow-hidden"
                      >
                        {imagePath && (
                          <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <ImageIcon className="h-12 w-12 text-purple-400/30" />
                            </div>
                            <Badge className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm">
                              {item.type}
                            </Badge>
                          </div>
                        )}
                        {!imagePath && (
                          <CardHeader>
                            <Badge variant="secondary" className="w-fit">{item.type}</Badge>
                          </CardHeader>
                        )}
                        <CardContent className={`space-y-4 ${imagePath ? 'p-5' : 'px-5 pb-5'}`}>
                          <div className="relative bg-muted/50 rounded-lg p-4 text-sm border">
                            <div className="line-clamp-4 text-foreground leading-relaxed">{item.keywords}</div>
                          </div>
                          
                          {item.tags && (
                            <div className="flex flex-wrap gap-1.5">
                              {item.tags.split(",").filter(Boolean).map((tag, tagIdx) => (
                                <Badge key={tagIdx} variant="outline" className="text-xs font-normal">
                                  {tag.trim()}
                                </Badge>
                              ))}
                            </div>
                          )}

                          <Button
                            size="sm"
                            variant={copiedText === item.keywords ? "secondary" : "default"}
                            onClick={() => handleCopy(item.keywords)}
                            className={`w-full transition-all ${copiedText !== item.keywords ? 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600' : ''}`}
                          >
                            {copiedText === item.keywords ? (
                              <>
                                <Check className="h-4 w-4 mr-2" />
                                已复制
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4 mr-2" />
                                复制关键词
                              </>
                            )}
                          </Button>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            {loadingProjects && (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
                <div className="text-muted-foreground">加载中...</div>
              </div>
            )}

            {!loadingProjects && filteredProjects.length === 0 && selectedProject && (
              <div className="text-center py-16">
                <Sparkles className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">未找到提示词</h3>
                <p className="text-muted-foreground">尝试调整搜索条件或类型</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="styles" className="space-y-6">
            {!selectedStyleCategory && (
              <div>
                <h3 className="text-xl font-bold mb-4">选择风格分类</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {styleCategories.map((category) => (
                    <Card 
                      key={category}
                      className="cursor-pointer hover:shadow-lg hover:border-purple-500/50 transition-all"
                      onClick={() => setSelectedStyleCategory(category)}
                    >
                      <CardHeader className="text-center p-4">
                        <CardTitle className="text-base">{category}</CardTitle>
                        <CardDescription className="text-xs">
                          {styleData?.[category]?.length || 0} 个关键词
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {selectedStyleCategory && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{selectedStyleCategory}</h3>
                    <p className="text-muted-foreground">
                      {filteredStyles[selectedStyleCategory]?.length || 0} 个关键词
                    </p>
                  </div>
                  <Button variant="outline" onClick={() => setSelectedStyleCategory(null)}>
                    返回分类列表
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(filteredStyles).map(([category, keywords]) =>
                    keywords.map((kw, idx) => (
                      <Card 
                        key={`${category}-${idx}`}
                        className="group hover:shadow-lg transition-all duration-300 hover:border-purple-500/50 cursor-pointer"
                        onClick={() => handleCopy(`${kw.cn}, ${kw.en}`)}
                      >
                        <CardContent className="p-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="font-semibold text-foreground">{kw.cn}</div>
                              <div className="text-sm text-muted-foreground">{kw.en}</div>
                            </div>
                            <Button
                              size="sm"
                              variant={copiedText === `${kw.cn}, ${kw.en}` ? "secondary" : "ghost"}
                              className="shrink-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCopy(`${kw.cn}, ${kw.en}`);
                              }}
                            >
                              {copiedText === `${kw.cn}, ${kw.en}` ? (
                                <Check className="h-4 w-4" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            )}

            {loadingStyles && (
              <div className="text-center py-16">
                <div className="text-muted-foreground">加载中...</div>
              </div>
            )}

            {!loadingStyles && Object.keys(filteredStyles).length === 0 && searchQuery && (
              <div className="text-center py-16">
                <Sparkles className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">未找到关键词</h3>
                <p className="text-muted-foreground">尝试其他搜索词</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </section>

      <footer className="border-t border-border/40 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>© 2024 {siteConfig.name}. 持续更新中...</p>
        </div>
      </footer>
    </div>
  );
}
