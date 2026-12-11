# 声纹 SoundCraft · Final Web Publishing Package (No Status Bar + MD3 Motion)

本地无损音乐播放器 UX/UI 最终发布版（360×800dp）：
- 已按教授最新反馈**全面移除所有页面的顶部状态栏（Status Bar）**；
- 加入完整的 MD3 微动效（欢迎页切换、FAB 菜单逐项阶梯展开、实色 Bottom Sheet 弹簧滑入、红心点赞弹出、竖向 EQ 与双语歌词平滑过渡、视网膜高清频谱曲线）；
- 支持 **简体中文 / 繁體中文 / 日本語 / 한국어 / English** 五国语言无缝切换。

## 包含文件
- `index.html` — 网站入口主页
- `style.css` — 完整样式与动画表
- `app.js` — 全部交互、频谱与 5 国语言逻辑
- `.nojekyll` — 禁用 Jekyll 预处理，保障 GitHub Pages 原样展示

## GitHub Desktop 一键推送发布步骤
1. 打开 **GitHub Desktop**，打开你的本地仓库文件夹（**Show in Explorer / Finder**）。
2. 将本压缩包解压出的所有文件覆盖粘贴到仓库根目录。
3. 回到 GitHub Desktop，填写 Summary（如 `Final version: remove status bar & add animations`）→ 点击 **Commit to main** → 点击右上角 **Push origin**。
4. 在网页版 GitHub 的 **Settings → Pages** 确认 Branch 为 `main` / `/ (root)`，1 分钟后刷新你的 GitHub Pages 链接即可展示最终版。
