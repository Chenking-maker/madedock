<div align="center">

# MadeDock · 造物坞

**把作品、当初的 AI 对话和代码仓库，放回同一张卡片。**

Keep the project, the conversation and the code together.

> **在线体验 / Live Demo → [chenking-maker.github.io/madedock](https://chenking-maker.github.io/madedock/)**
>
> 打开即用，无需安装 · 数据只保存在你自己的浏览器里

[下载离线版 · Download ZIP](https://github.com/Chenking-maker/madedock/archive/refs/heads/main.zip) · [上手教程](#start) · [English](#english)

免费使用 · 纯前端页面 · 数据留在本地

</div>

---

上个月做的工具还在电脑里，但忘了在哪段对话里改过它？在 MadeDock 搜索作品名，点开卡片，再点「回到对话」，就能从保存的链接继续。也可以把已上线的网站和 GitHub 仓库放在同一张卡片里。

<a id="start"></a>
## 从第一件作品开始

直接打开[在线体验地址](https://chenking-maker.github.io/madedock/)，或下载 ZIP 后用桌面浏览器打开 `index.html`。无需注册或配置。先浏览六件示例作品，或选择下面一种方式：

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

## 免费版和后续计划

**当前免费版**包含作品墙、搜索、收藏、目录导入、规则分类、名称建议、备份和本地初检，全部在浏览器本地运行。界面里的「熔炉 · 升级建议」使用本地规则，不调用 AI，也不收费。

**后续规划**：账号登录、AI 深度诊断与会员服务尚未接入，当前没有购买入口。免费整理作品无需订阅。

<a id="english"></a>
## English

MadeDock is a free, browser-based library for projects you build with AI. Save a live URL, the original chat and a repository on one card. The current interface is in Chinese.

1. Open the [live demo](https://chenking-maker.github.io/madedock/) or download the ZIP and open `index.html` in a desktop browser. No account, build or API key is required.
2. Choose **添加作品** to add a link, **导入文件夹** to import local HTML files once, or **连接目录** to connect one folder in a supported browser. The visible tab checks for new pages about every 45 seconds.
3. Press `Ctrl K` to find a card. Choose **回到对话** to reopen the chat URL you saved. Chat histories are not imported automatically.
4. Use **数据与设置 → 导出备份** before switching browsers or moving to another site address. A backup contains library records, not project files. Restoring replaces the current library.

Your library stays in your own browser. Static previews disable scripts and external resources. The free review uses local rules; accounts, AI diagnostics and paid plans are not available yet.

---

Made by [Chenking](https://github.com/Chenking-maker)
