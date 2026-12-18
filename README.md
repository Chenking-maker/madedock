<div align="center">

# MadeDock · 造物坞

**把作品、当初的 AI 对话和代码仓库，放回同一张卡片。**

Keep the project, the conversation and the code together.

[下载免费版 · Download ZIP](https://github.com/Chenking-maker/madedock/archive/refs/heads/main.zip) · [上手教程](#start) · [English](#english)

GitHub 授权登录 · 作品留在本机 · Node.js 服务

</div>

---

上个月做的工具还在电脑里，但忘了在哪段对话里改过它？在 MadeDock 搜索作品名，点开卡片，再点「回到对话」，就能从保存的链接继续。也可以把已上线的网站和 GitHub 仓库放在同一张卡片里。

<a id="start"></a>
## 从第一件作品开始

使用管理员提供的站点地址进入，点击「使用 GitHub 登录」。旧版请先导出备份，新版按 GitHub 账号区分浏览器记录，不自动迁移。登录不会加密本机浏览器数据，共享设备请使用独立浏览器配置。

### 自行部署 / Self-hosting

1. Node.js 22+，无需 npm 依赖。创建 [GitHub OAuth App](https://github.com/settings/applications/new)。Homepage 填站点根地址，本地默认 http://127.0.0.1:8789 ，回调填 http://127.0.0.1:8789/auth/callback 。线上用独立 HTTPS 域名并同步替换这两个地址。
2. Set server environment variables GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET and APP_ORIGIN (exact public origin without a trailing slash). PORT defaults to 8789. Keep secrets outside the repository.
3. Run **node server.mjs**. Expose only this service, never the repository as static files. GitHub Pages cannot run this server. Sessions expire after 8 hours or on restart. Use one instance.

### 登录后

目录按根文件夹合并，可批量设置和移出记录。编辑 HTML 可下载副本，原文件保持不变。先浏览六件示例作品，或直接选择下面一种方式：

| 你手里有什么？ | 怎么做 |
| --- | --- |
| 一个网址或一段对话 | 点「添加作品」，填写名称。产品网址放在「打开作品」，对话网址放在「回到对话」，保存。只填其中一个也行。 |
| 一批本地网页 | 点「导入文件夹」，选择目录，勾选需要的 HTML 文件，确认导入。识别的名称和分类都可以修改。 |
| 持续新增作品的目录 | 用支持目录授权的桌面浏览器，点「连接目录」，选一个作品父目录并允许读取。页面在前台时约每 45 秒检查一次。 |

**试一遍：** 按 `Ctrl K` 搜索刚添加的名称，打开卡片，检查「打开作品」或「回到对话」能否带你回到原处。忘记步骤时，点「新手演示」。

### 用之前，了解这几件事

- **作品库保存在当前浏览器。** 更换电脑、浏览器或访问地址前，先在「数据与设置」导出备份，再到新环境恢复。恢复会替换当前个人库。备份包含私人链接、备注与封面，不含原始项目文件，请妥善保管。
- **目录连接是只读的。** 一次连接一个目录，关闭页面后暂停。浏览器可能要求重新授权。没有目录连接权限时，可以用「导入文件夹」。相同相对路径会合并。
- **预览只展示静态内容。** 脚本和外部资源默认禁用。要体验完整交互，请打开原项目或保存线上地址。作品来源是分类标签，原始对话需要自己绑定。

## 免费版和 AI 熔炉

**免费版**包含作品墙、搜索、收藏、目录导入、规则分类、名称建议、备份和本地初检。当前界面里的「熔炉 · 升级建议」使用本地规则，不调用 AI，也不收费。

**AI 熔炉会员版（规划中）**将提供针对具体作品的深度诊断、改进优先级和验收步骤。当前版本没有会员购买入口。免费整理作品无需订阅。

<a id="english"></a>
## English

MadeDock is a free, browser-based library for projects you build with AI. Save a live URL, the original chat and a repository on one card. The current interface is in Chinese.

1. [Download the ZIP](https://github.com/Chenking-maker/madedock/archive/refs/heads/main.zip), follow Self-hosting above, or visit your hosted instance. Sign in with GitHub to continue.
2. Choose **添加作品** to add a link, **导入文件夹** to import local HTML files once, or **连接目录** to connect one folder in a supported browser. The visible tab checks for new pages about every 45 seconds.
3. Press `Ctrl K` to find a card. Choose **回到对话** to reopen the chat URL you saved. Chat histories are not imported automatically.
4. Use **数据与设置 → 导出备份** before switching browsers or moving to another site address. A backup contains library records, not project files. Restoring replaces the current library.

Static previews disable scripts and external resources. The free review uses local rules. AI Furnace, a planned paid service for project-specific reviews, is not available yet.

---

Made by [Chenking](https://github.com/Chenking-maker)
