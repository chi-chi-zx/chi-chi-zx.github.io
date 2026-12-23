# 个人学术主页

双击 `dist/index.html` 即可预览。页面使用静态 HTML 和 CSS，字体和头像都放在本地，无需安装依赖。修改后刷新浏览器即可查看。

## 填写内容

所有展示文字都在 `dist/index.html`，每个栏目都有中文注释。

- 全文替换 `Your Name`，再更新研究方向、简介、邮箱和页脚地点。
- 将照片放在 `dist/` 下，把 `portrait.svg` 换成照片文件名，并在 `alt` 填写姓名。照片按 4∶5 居中裁切。
- 给对应的链接补上地址，例如 `<a href="cv.pdf">CV (PDF)</a>`。简历 PDF 也放在 `dist/` 下。邮箱链接使用 `mailto:` 前缀。
- 每篇论文对应 `#pubs` 列表中的一个 `<li>`。用 `<strong>` 标出自己的名字。无需标记共同一作时，可去掉星号和说明。
- 在 `<section id="projects" hidden …>` 中移除 `hidden` 即可显示项目及其导航入口。
- 在 `#service` 中按成对的 `<dt>` 和 `<dd>` 填写学术服务角色、会议或期刊及年份。

## 样式与字体

布局、颜色和移动端规则见 `dist/style.css`。Newsreader 与 Manrope 的拉丁字符字体文件和许可证放在 `dist/fonts/`。版式参考 [Liheng Ma 的个人主页](https://liamma.github.io/#about)。

部署静态网站时，以 `dist/` 为网站根目录。修改本地文件不会自动更新已发布的版本。
