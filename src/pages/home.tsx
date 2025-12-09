import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Sparkles, Copy, Check, TrendingUp, Grid3x3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { siteConfig } from "@/config";
import { loadNeteaseProjects, loadStyleCategories, getUniqueProjects, getUniqueTypes, filterProjectsByProject, filterProjectsByType, searchProjects, searchStyleKeywords } from "@/lib/data-loader";
import type { TabType } from "@/types/data";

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
                    {totalProjects + totalStyleKeywords}+ 提示词
                  </Badge>
                  <Badge variant="secondary" className="hidden sm:flex items-center gap-1">
                    <Grid3x3 className="h-3 w-3" />
                    {totalCategories}+ 分类
                  </Badge>
                </div>
              </div>
            </div>
          </header>

          <section className="container mx-auto px-4 py-12">
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="text-center">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                  <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent">
                    {siteConfig.tagline}
                  </span>
                </h2>
                <p className="text-muted-foreground">
                  {siteConfig.description}
                </p>
              </div>
              
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="搜索项目、关键词、类型、风格..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 border-2 focus:border-purple-500 transition-colors"
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="container mx-auto px-4 pb-12">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabType)} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="projects" className="text-base">网易项目</TabsTrigger>
            <TabsTrigger value="styles" className="text-base">风格类型</TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-6">
            {!selectedProject && (
              <div>
                <h3 className="text-xl font-bold mb-4">选择项目</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {projects.map((project) => (
                    <Card 
                      key={project}
                      className="cursor-pointer hover:shadow-lg hover:border-purple-500/50 transition-all"
                      onClick={() => setSelectedProject(project)}
                    >
                      <CardHeader className="text-center">
                        <CardTitle className="text-lg">{project}</CardTitle>
                        <CardDescription>
                          {neteaseData?.filter(p => p.project === project).length} 个提示词
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {selectedProject && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{selectedProject}</h3>
                    <p className="text-muted-foreground">{filteredProjects.length} 个提示词</p>
                  </div>
                  <Button variant="outline" onClick={() => setSelectedProject(null)}>
                    返回项目列表
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedType === null ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedType(null)}
                  >
                    全部类型
                  </Button>
                  {types.map((type) => (
                    <Button
                      key={type}
                      variant={selectedType === type ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedType(selectedType === type ? null : type)}
                    >
                      {type}
                    </Button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((item, idx) => (
                    <Card 
                      key={idx}
                      className="group hover:shadow-lg transition-all duration-300 hover:border-purple-500/50 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <CardHeader className="relative">
                        <div className="flex items-start justify-between gap-2">
                          <Badge variant="secondary">{item.type}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="relative space-y-4">
                        <div className="relative bg-muted/50 rounded-lg p-3 text-sm">
                          <div className="line-clamp-4 text-foreground/80">{item.keywords}</div>
                        </div>
                        
                        {item.tags && (
                          <div className="flex flex-wrap gap-1">
                            {item.tags.split(",").filter(Boolean).map((tag, tagIdx) => (
                              <Badge key={tagIdx} variant="outline" className="text-xs">
                                {tag.trim()}
                              </Badge>
                            ))}
                          </div>
                        )}

                        <Button
                          size="sm"
                          variant={copiedText === item.keywords ? "secondary" : "default"}
                          onClick={() => handleCopy(item.keywords)}
                          className="w-full transition-all"
                        >
                          {copiedText === item.keywords ? (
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
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {loadingProjects && (
              <div className="text-center py-16">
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
