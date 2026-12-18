# MadeDock · GitHub 登录部署

[Render 控制台](https://dashboard.render.com/) · [注册 GitHub OAuth App](https://github.com/settings/applications/new) · [Pages 设置](https://github.com/Chenking-maker/madedock/settings/pages)

此分支启动命令为 `node _server/server.mjs`（服务的目录根），不是旧版 README 中的根目录命令。只部署一个实例；服务重启后需要重新登录。不要用静态服务发布整个仓库。

## 1. 启动独立服务

在 Render 选择 New → Blueprint，连接 `Chenking-maker/madedock`，选择 `feat/pages-github-login` 分支及根目录 `render.yaml`。检查是否为免费实例，若要求付费先暂停。启动命令默认使用 Render 提供的 `RENDER_EXTERNAL_URL` 作为站点根地址；使用自定义域名时，把 `APP_ORIGIN` 设为完整的 HTTPS 根地址（不带末尾斜杠）。首次启动未配置 OAuth 凭据时，只显示未配置提示，不会开放作品库。

## 2. 开通 GitHub 登录

复制部署成功后的实际服务 HTTPS 根地址。在 GitHub 创建 OAuth App，名称填 MadeDock，Homepage URL 填 `https://chenking-maker.github.io/madedock/`，Authorization callback URL 填 **服务根地址 + `/auth/callback`**。将 `GITHUB_CLIENT_ID` 与 `GITHUB_CLIENT_SECRET` 只填入 Render 服务的 Environment，保存并重新部署。不要把密钥写进网页、仓库或聊天。

## 3. 验证后再发布

1. 未登录访问服务的 `/session` 应返回 401；退出后刷新应回到登录页。
2. 确认 GitHub 登录能看到作品库。
3. 把真实服务根地址写入 `index.html` 中 `madedock-service` 这个 meta 的 content（只填根地址，不要带 `/auth/callback`）。
4. 测试首页的登录跳转是否正确。
5. 合并到 `main` 后切换 Render 服务跟踪 `main`，再删除开发分支。
6. Pages 使用 `main` 根目录、默认 Jekyll 构建，确保不发布 `_server`。
7. 检查 https://chenking-maker.github.io/madedock/ ，在仓库 About → Website 和 README 添加验证后的网址。
8. 迁移旧作品：先在原浏览器导出，再在新域名恢复。
