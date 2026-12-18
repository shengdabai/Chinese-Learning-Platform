# 中文学堂：中文课程目录与购物车演示

这是一个面向中文学习者的前端原型。你可以按关键词、分类和级别查找示例课程，打开课程详情，再试用购物车。它没有可观看的课程，也不能注册、下单或付款。

## 本地试用

使用 Node.js 20（与仓库 CI 一致），在仓库根目录运行：

```bash
npm ci
npm run dev -- --host 127.0.0.1 --strictPort
```

1. 打开 [课程目录](http://127.0.0.1:5173/courses?q=HSK)，查看 `HSK` 搜索结果。
2. 打开 **HSK 1-2 零基础中文入门**。点「加入购物车」两次，再查看购物车：同一课程只保留一份。
3. 刷新购物车页面。购物车只保存在内存中，刷新就会清空；课程筛选条件则保存在网址里。

目前内置 6 条模拟课程数据，其中 5 门可浏览、1 门标记为即将上线。即将上线的课程不能加入购物车。试听按钮只显示提示，登录和结算不会成功。个人中心、我的课程、订单和联系页面仍为占位；筛选、试用和测试都不需要真实账号或支付信息。页面价格和人数为演示数据，不代表销售中的课程或会员计划。

## 项目结构

| 位置 | 用途 |
| --- | --- |
| [`src/App.tsx`](src/App.tsx) | 页面路由 |
| [`src/pages/`](src/pages/) | 首页、课程目录（`CourseList.tsx`）、详情（`CourseDetail.tsx`）、购物车、登录、定价与关于页 |
| [`src/components/`](src/components/) | 导航栏、轮播、课程卡片、空态与基础 UI 组件 |
| [`src/store/useStore.ts`](src/store/useStore.ts) | 示例课程、登录占位与内存购物车 |
| [`src/__tests__/`](src/__tests__/) | 路由、购物车、筛选、弹窗、静态服务与安全边界测试 |
| [`scripts/serve.mjs`](scripts/serve.mjs) | 构建后的静态服务（`npm start`） |
| [`Dockerfile`](Dockerfile) | 静态服务容器构建配置 |
| [`.github/workflows/ci.yml`](.github/workflows/ci.yml) | 检查、测试、构建和容器构建，不部署 |

主要依赖是 React、TypeScript、Vite、Tailwind CSS、Zustand 和 React Router，版本以锁文件为准。

## 验证与构建

```bash
npm run check    # TypeScript 类型检查
npm run lint     # ESLint
npm test         # Vitest，包括 jsdom 交互测试
npm run build    # 生成 dist/，不部署
npm run preview -- --host 127.0.0.1
```

需要检查容器使用的静态服务时，先执行 `npm run build`，再运行 `npm start`。该服务监听 `0.0.0.0`，默认端口 3000，可通过 `PORT` 指定端口；仅需本机浏览时优先使用上面的预览命令。静态服务支持课程详情等深链刷新；缺失的静态文件和 `/api` 请求返回 404。`GET /healthz` 检查构建入口是否可读，不会验证任何外部服务。

用 [Dockerfile](Dockerfile) 本地试跑同一静态服务：

```bash
docker build -t chinese-learning-platform .
docker run --rm -p 127.0.0.1:3000:3000 chinese-learning-platform
```

## 支持项目

欢迎[赞助支持](https://github.com/sponsors/shengdabai)。

## 许可

本项目采用 [MIT License](LICENSE) 开源许可。
