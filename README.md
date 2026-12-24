# 个人学术主页

双击 `dist/index.html` 即可预览。页面使用静态 HTML 和 CSS，字体和头像都放在本地，无需安装依赖。修改后刷新浏览器即可查看。

## 填写内容

所有展示文字都在 `dist/index.html`，每个栏目都有中文注释。

- 在 `#about` 更新研究方向、简介和邮箱。
- 当前头像来自用户提供的高清照片。替换时，将新照片放在 `dist/` 下，再更新图片的 `src`。照片按 4∶5 居中裁切。
- 如需添加简历，将文件放在 `dist/` 下，并在简介的链接列表中添加 `<li><a href="cv.pdf">CV (PDF)</a></li>`。
- 在 `#news` 更新近期动态。每条动态用一个 `<li>`，最新的放在最上面。日期写在 `<time>` 元素里，`datetime` 可用 `YYYY-MM` 或 `YYYY-MM-DD`。用 `<strong class="venue">` 标出会议或期刊名。
- 每篇论文对应 `#pubs` 列表中的一个 `<li>`。用 `<strong>` 标出自己的名字。
- 完整论文列表见 `dist/publications.html`。每个年份有自己的栏目，论文标题链接到原文，另列已核实的代码、项目或数据链接。
- 在 `<section id="projects" hidden …>` 中移除 `hidden` 即可显示项目及其导航入口。
- 在 `#service` 中更新审稿年份，或用成对的 `<dt>` 和 `<dd>` 添加学术服务角色。

## 样式与字体

布局、颜色和移动端规则见 `dist/style.css`。Newsreader 与 Manrope 的拉丁字符字体文件和许可证放在 `dist/fonts/`。版式参考 [Liheng Ma 的个人主页](https://liamma.github.io/#about)。

部署静态网站时，以 `dist/` 为网站根目录。修改本地文件不会自动更新已发布的版本。

## 访客地图

国界图来自 [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)。Sites 使用 `node worker/build.mjs` 构建 Worker。Worker 读取托管平台提供的国家代码，在 D1 累加页面浏览量，不存储 IP 地址、浏览器标识或单次访问记录。GitHub Pages 通过独立的[访客统计接口](https://zhixiang-visitor-api.cameradirect-9721.chatgpt.site/)记录主页与论文页的国家级浏览量。
