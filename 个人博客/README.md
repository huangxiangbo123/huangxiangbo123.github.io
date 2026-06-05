# 个人博客网站

这是一个模仿 FeiTwnd Blog 设计的静态博客网站。

## 文件结构

- `index.html` - 首页，包含文章列表
- `archive.html` - 归档页面，按时间线显示文章
- `about.html` - 关于页面
- `links.html` - 友链页面
- `message.html` - 留言板页面
- `styles.css` - 样式文件
- `script.js` - JavaScript交互文件

## 功能特性

1. **响应式设计** - 支持桌面端和移动端
2. **主题切换** - 支持亮色/暗色模式切换
3. **搜索功能** - 搜索框展开/收起动画
4. **移动端菜单** - 汉堡菜单按钮，点击展开导航
5. **回到顶部** - 滚动超过400px显示回到顶部按钮
6. **文章卡片** - 悬停效果，点击跳转
7. **归档时间线** - 按年份分组显示文章
8. **留言板** - 表单提交和留言展示
9. **友链展示** - 网格布局展示友情链接
10. **关于页面** - 个人信息和技术栈展示

## 使用方法

1. 直接用浏览器打开 `index.html` 文件即可访问首页
2. 通过导航栏访问不同页面：
   - 首页：`index.html`
   - 归档：`archive.html`
   - 友链：`links.html`
   - 留言：`message.html`
   - 关于：`about.html`

## 自定义修改

### 修改个人信息

1. 修改 `index.html` 中的英雄横幅内容
2. 修改 `about.html` 中的个人介绍
3. 修改 `styles.css` 中的颜色变量

### 添加新文章

在 `index.html` 的 `.article-list` 中添加新的文章卡片：

```html
<div class="article-card">
    <div class="card-cover">
        <img src="图片链接" alt="文章封面">
    </div>
    <div class="card-content">
        <div class="card-meta">
            <span class="card-category">分类</span>
            <span class="card-date">日期</span>
        </div>
        <h2 class="card-title">文章标题</h2>
        <p class="card-summary">文章摘要</p>
        <div class="card-tags">
            <span class="card-tag">标签1</span>
            <span class="card-tag">标签2</span>
        </div>
    </div>
</div>
```

## 技术栈

- HTML5
- CSS3 (CSS变量、Flexbox、Grid)
- JavaScript (ES6+)
- 响应式设计
- 暗色模式支持

## 注意事项

1. 图片链接使用了 picsum.photos 的随机图片，实际使用时请替换为真实图片
2. 搜索功能目前只是弹窗提示，需要后端支持才能实现真实搜索
3. 表单提交功能需要后端支持才能保存数据
4. 所有页面都使用了相同的头部和尾部代码，修改时请保持一致性