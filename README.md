<div align="center">
  <a href="https://github.com/ShengzhiSang/singularity-transfer-docs">
    <img src="./assets/logo.svg" width="104" height="104" alt="奇点 Singularity 标志">
  </a>

# 奇点 · Singularity

**把文件交给黑洞，从另一台设备的白洞取回。**

一个面向同一局域网的文件传输 Web App。<br>
真实测地线黑洞 · 实时白洞喷发 · 分片续传 · 手机与电脑共用一套界面。

[![Platform](https://img.shields.io/badge/platform-Android%20%7C%20Web-3f6d82?style=flat-square)](https://github.com/ShengzhiSang/singularity-transfer-docs)
[![Renderer](https://img.shields.io/badge/renderer-WebGL2-b88a53?style=flat-square)](https://github.com/ShengzhiSang/singularity-transfer-docs)
[![Backend](https://img.shields.io/badge/backend-Node.js-4f7d68?style=flat-square)](https://github.com/ShengzhiSang/singularity-transfer-docs)
[![Network](https://img.shields.io/badge/network-LAN%20only-6f6257?style=flat-square)](https://github.com/ShengzhiSang/singularity-transfer-docs)
[![Languages](https://img.shields.io/badge/languages-HTML%20%C2%B7%20CSS%20%C2%B7%20JavaScript-586b76?style=flat-square)](https://github.com/ShengzhiSang/singularity-transfer-docs)

[在线介绍页](https://shengzhisang.github.io/singularity-transfer-docs/) · [完整使用说明](./USAGE.md) · [提交问题](https://github.com/ShengzhiSang/singularity-transfer-docs/issues)

</div>

<img src="./assets/home-desktop.png" width="100%" alt="奇点在桌面浏览器中的主页">

## 目录

1. [这是什么](#1-这是什么)
2. [功能与界面](#2-功能与界面)
3. [电脑端操作](#3-电脑端操作)
4. [手机端操作](#4-手机端操作)
5. [局域网与权限](#5-局域网与权限)
6. [同类项目与实现方式](#6-同类项目与实现方式)
7. [常见问题](#7-常见问题)

---

## 1. 这是什么

奇点把跨设备传文件重新映射成两个动作：**发送端黑洞吸入，接收端白洞喷发**。

它不是“给普通上传套一层特效”。黑洞画面由实时测地线光线追踪生成，吸积盘、多普勒束流和光子环从积分中产生；白洞喷发则由独立着色器和真实传输事件共同驱动。

| 项目 | 说明 |
|---|---|
| 使用场景 | 同一 Wi-Fi 下，手机与电脑快速互传文件 |
| 是否需要互联网 | 不需要 |
| 是否需要注册 | 不需要 |
| 配对方式 | 6 位房间码或二维码 |
| 单文件上限 | 4 GB |
| 文件保留 | 中转机约 30 分钟 |
| 客户端 | 桌面/手机浏览器，或 Android WebView 壳 |
| 服务端 | Node.js，本地运行，无数据库 |

> 当前定位是可信局域网内的个人工具与作品展示，不是公网文件服务。

## 2. 功能与界面

- **真实文件事件驱动**：选择、上传、完成、接收分别触发不同形态，不动画造假进度。
- **黑洞吸入**：文件卡片沿弯曲路径拉伸、旋转并缩小进入中心。
- **白洞喷发**：发送与完成时释放光波、粒子与文件卡片。
- **角色眼睛**：黑白洞拥有纯白眼形，支持黑眶白眼、纯黑眼、关闭三种状态。
- **分片续传**：4 MB 分片，网络中断后重新选择同一文件即可继续。
- **双端响应式**：桌面双列工作台，手机单列操作；四个导航页保持一致。
- **本地优先**：二维码在本地生成，文件只在局域网中转。

| 桌面端 | 手机端 |
|---|---|
| ![桌面端主页](./assets/home-desktop.png) | ![手机端主页](./assets/home-mobile.png) |

白洞眼形：

| 黑眶白眼 | 纯黑眼 |
|---|---|
| ![黑眶白眼](./assets/eye-outline.png) | ![纯黑眼](./assets/eye-solid.png) |

## 3. 电脑端操作

电脑端是**发送端，也是局域网中转服务所在设备**。

1. 确认已安装 Node.js 18 或更高版本。
2. 在项目运行目录启动本地服务：
   ```bash
   node server.mjs
   ```
3. 浏览器打开 `http://localhost:4180`。
4. 进入「配对」页，记下 6 位房间码，或让手机扫描二维码。
5. 回到「奇点」页：
   - 点击「选择文件发送」；
   - 或把一个/多个文件直接拖到黑洞上。
6. 文件吸入后，白洞显示发送进度；完成后对方即可下载。

**接收文件**：保持页面打开，另一台设备发送后，黑洞会吐出一张文件卡片，点击即可保存。

> Windows 首次运行若弹出防火墙提示，请允许 Node.js 在**专用网络**通信。不要开放到公共网络。

## 4. 手机端操作

### 方式 A：浏览器直接使用（无需安装）

1. 手机与电脑连接同一个 Wi-Fi。
2. 在电脑的「配对」页扫码，或手动打开：
   ```text
   http://电脑的局域网IP:4180
   ```
3. 输入与电脑相同的 6 位房间码。
4. 点击「选择文件发送」，从系统文件选择器选中文件。
5. 接收文件时，按浏览器提示下载；Android 通常保存到「下载」目录。

### 方式 B：Android 安装包

安装后打开应用，应用会尝试连接电脑端服务；连接成功后操作与浏览器版一致，文件由系统下载管理器保存。若所有地址都不可达，应用会进入离线界面，只能预览、不能传输。

> [!IMPORTANT]
> **奇点当前不需要开启 Android 无障碍服务。**
>
> 文件传输只使用网络、文件选择器和系统下载管理器。无障碍服务可以读取屏幕内容并模拟点击，权限范围远大于传文件所需。只有当你使用第三方“自动点击/悬浮球”套壳工具时，才需要按那个工具的要求开启；这不是奇点本身的前置条件。

要在手机分享菜单里直接出现「发送到奇点」，正确路线是 Android `ACTION_SEND` 意图或 PWA `share_target`，不是无障碍服务。相关实现取舍见 [第 6 节](#6-同类项目与实现方式)。

## 5. 局域网与权限

### 必须满足

| 条件 | 说明 |
|---|---|
| 同一局域网 | 手机与电脑连接同一路由器或同一热点 |
| 未开启 AP 隔离 | 访客网络常开启“客户端隔离”，设备之间无法互访 |
| 关闭 VPN/代理 | VPN 可能把局域网流量带离本地网段 |
| 防火墙放行 | 允许 Node.js 接收专用网络连接，端口 `4180` |
| 使用局域网 IP | 手机访问 `localhost` 只会指向手机自己 |

### 工作方式

```text
手机/电脑浏览器
      │  同一 Wi-Fi
      ▼
电脑上的 Node.js 中转服务
      │  分片上传 → 合并 → SSE 通知
      ▼
另一台设备的浏览器/Android App
```

- 文件不经过云端账号，也不依赖外网。
- 中转文件保留约 30 分钟，之后清理。
- 当前**没有强身份认证和传输加密**，不要传敏感文件，不要把服务暴露到公网。
- 房间码只用于事件路由，不是安全密码。

### 连不上时按顺序检查

1. 手机能否打开电脑的局域网地址？
2. 两台设备是否在同一网段？
3. Windows 防火墙是否允许 Node.js？
4. 路由器是否开启了访客隔离/AP 隔离？
5. 是否开启了 VPN 或系统代理？
6. 房间码是否完全一致？

更完整的排查步骤见 [USAGE.md](./USAGE.md#连不上时怎么排查)。

## 6. 同类项目与实现方式

### 可以参考的开源项目

| 项目 | 技术路线 | 值得借鉴 | 代价 |
|---|---|---|---|
| [LocalSend](https://github.com/localsend/localsend) | Flutter / Dart，UDP 组播发现 + HTTPS REST | 自动发现、跨平台、协议清晰、无需互联网 | 需要各平台原生客户端 |
| [PairDrop](https://github.com/schlagmichdoch/PairDrop) | Vanilla JS + Node.js + WebRTC/WebSocket + PWA | 浏览器即用、分享菜单、临时房间 | WebRTC 信令与 NAT 穿透复杂 |
| [KDE Connect](https://github.com/KDE/kdeconnect-android) | Kotlin / Qt / C++ | 设备配对、系统集成、插件丰富 | 工程重，偏桌面生态 |
| [Warpinator](https://github.com/linuxmint/warpinator) | Python / GTK + gRPC + Zeroconf | 局域网自动发现、实现直接 | 桌面优先，跨平台依赖多个移植版 |
| **奇点** | WebGL2 + Node.js + HTTP 分片 + SSE | 无安装、二维码配对、强视觉反馈 | 需要一台电脑常驻本地服务 |

### 手机端如何快速实现

| 目标 | 推荐方案 | 是否需要无障碍 |
|---|---|---|
| 浏览器直接传 | 响应式 Web App + 二维码 + 房间码 | 否 |
| 从其他 App 分享文件 | Android `ACTION_SEND` 或 PWA `share_target` | 否 |
| 桌面悬浮球 | `SYSTEM_ALERT_WINDOW` 悬浮窗 + 前台服务 | 否 |
| 自动读取界面并模拟点击 | `AccessibilityService` | 是，但不建议用于传文件 |

**最快路径**：先做 PWA/WebView，手机扫码即用；第二步再注册系统分享菜单。无障碍应当是最后考虑、且只用于明确的辅助功能场景。

### 电脑端如何快速实现

| 目标 | 推荐方案 |
|---|---|
| 最快做出可用原型 | Node.js 本地 HTTP 服务 + 浏览器前端 + SSE |
| 自动发现设备 | UDP 组播（LocalSend 路线）或 mDNS/Zeroconf |
| 做成桌面应用 | Tauri / Electron 包装现有 Web 界面 |
| 系统右键发送 | 注册“发送到”菜单或系统分享扩展 |
| 大文件稳定传输 | 分片上传、流式落盘、`Range` 下载、断点续传 |

奇点选择“电脑跑服务、两端开网页”，因为它用最少客户端成本换到了手机与桌面的即时互传；代价是电脑必须在线。

### 使用语言与技术栈

`HTML5` · `CSS3` · `JavaScript` · `Node.js` · `WebGL2 / GLSL` · `Android WebView / Java`

## 7. 常见问题

<details>
<summary><strong>手机需要安装 App 吗？</strong></summary>
<br>
可以不安装。手机与电脑在同一 Wi-Fi 下，用浏览器打开电脑地址即可。安装包只是把同一套页面放进 WebView，并补上系统下载能力。
</details>

<details>
<summary><strong>为什么手机打不开 localhost？</strong></summary>
<br>
<code>localhost</code> 在手机上指向手机自身。请使用电脑的局域网 IP，或直接扫描配对页二维码。
</details>

<details>
<summary><strong>需要打开无障碍服务吗？</strong></summary>
<br>
不需要。奇点不使用无障碍服务读取屏幕或模拟点击。若未来加入“从任意 App 自动抓取并发送”的自动化能力，才可能涉及无障碍；这应当作为独立、可关闭的可选功能，并明确说明隐私影响。
</details>

<details>
<summary><strong>为什么另一台设备一直不在线？</strong></summary>
<br>
先确认两台设备在同一网段，再检查访客网络隔离、VPN、防火墙和房间码。详细步骤见 <a href="./USAGE.md">USAGE.md</a>。
</details>

<details>
<summary><strong>文件会被保存多久？</strong></summary>
<br>
中转文件默认保留约 30 分钟。接收端下载到本地后，文件由接收设备自行管理。
</details>

<details>
<summary><strong>可以传到公网吗？</strong></summary>
<br>
当前版本不适合。它没有账号体系、强认证和传输加密。公网部署至少需要 HTTPS、一次性令牌、限流、配额和滥用防护。
</details>

---

<div align="center">

**[完整使用说明](./USAGE.md)** · **[在线介绍页](https://shengzhisang.github.io/singularity-transfer-docs/)** · **[GitHub Issues](https://github.com/ShengzhiSang/singularity-transfer-docs/issues)**

文档与截图 © 2026 Shengzhi Sang。未经书面许可，不得转载或用于商业用途。

</div>
