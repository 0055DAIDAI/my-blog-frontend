export interface Series {
  id: number;
  title: string;
  summary: string;
  cover: string;
  category: number; // 1=项目, 2=技术
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  createdAt: string;
}

export const mockSeriesList: Series[] = [
  {
    id: 101,
    title: 'Nano Banana Pro 交互教程',
    summary: '深度拆解基于水墨风格的移动端分镜设计，包含 5 个核心交互步骤与视觉推演。',
    cover: 'https://picsum.photos/600/400?random=20',
    category: 1,
    totalViews: 15200,
    totalLikes: 840,
    totalComments: 120,
    createdAt: '2026-03-10'
  },
  {
    id: 102,
    title: 'AI 图像生成进阶工作流',
    summary: '探索 Cinematic 电影感 Prompt 的构建，专注于双重曝光与胶片颗粒的商业化应用。',
    cover: 'https://picsum.photos/600/400?random=21',
    category: 2,
    totalViews: 8900,
    totalLikes: 560,
    totalComments: 89,
    createdAt: '2026-04-15'
  }
];
