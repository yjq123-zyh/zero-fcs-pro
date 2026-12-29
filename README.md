# 《零号火控》 · ZERO FCS v3.0

> **官网主页与一键下载**：[https://yjq123-zyh.github.io/zero-fcs-pro/](https://yjq123-zyh.github.io/zero-fcs-pro/)  
> **Windows 绿色免安装畅玩版（Release v3.0.0）**：[下载 ZeroFCS_v3.0_Windows.zip](https://github.com/yjq123-zyh/zero-fcs-pro/releases/download/v3.0.0/ZeroFCS_v3.0_Windows.zip)（约 295 MB，解压后双击 `零号火控.exe` 直接开玩）  
> **免下载在线试玩（v2.5 WebGPU 浏览器旧版）**：[https://yjq123-zyh.github.io/zero-fcs-pro/web/](https://yjq123-zyh.github.io/zero-fcs-pro/web/)

现代合成营装甲与步兵协同作战 3D 战术游戏。**v3.0.0** 全面重构至 **Godot 4.5.2（Vulkan Forward+ 渲染管线 + 内置 Jolt Physics 3D）**，覆盖中 / 美 / 俄三阵营 10 款实车模型、步兵与反坦克阵地协同、硬核甲弹穿深与断履飞链物理、3D X-Ray 内构复盘、60 条军用电台男声剧情战役以及原生双人联机。

---

## v3.0 实机画面（Vulkan Forward+ · 1920×1080）

| 拂晓整备场主界面（ZTZ-99A） | 装备整备（三阵营 10 车 + 步兵阵地） |
| :---: | :---: |
| ![主界面](docs/screenshots/01_home_apron.jpg) | ![装备整备](docs/screenshots/02_garage_m1a2.jpg) |

| 1800 m 东欧松林谷地剧情战役 | 1274 m 立体建筑城市巷战 |
| :---: | :---: |
| ![山谷战役](docs/screenshots/03_valley_campaign.jpg) | ![城市巷战](docs/screenshots/04_city_urban.jpg) |

| 黄昏油库枢纽阻击（T-90AM） | 炮镜弹道火控与实时 3D X-Ray 复盘 |
| :---: | :---: |
| ![黄昏战役](docs/screenshots/05_dusk_valley.jpg) | ![炮镜与X-Ray](docs/screenshots/06_optics_xray.jpg) |

---

## 核心特性（v3.0.0）

- **三阵营 10 款写实装甲载具**：
  - **中方**：ZTZ-99A 主战坦克、ZBD-04A 履带步战车、ZBL-08 8×8 轮式步战车；
  - **美方**：M1A2 艾布拉姆斯、M2A3 布雷德利、斯特赖克 M2、悍马 .50 机枪车；
  - **俄方**：T-90AM 主战坦克、BMP-2 履带步战车、BTR-82A 8×8 轮式步战车。
- **步兵与重火力阵地协同**：按 `E` 随时下车切换步兵（突击步枪 / M72 LAW / RPG-7）或接管 M2 .50 机枪堡与 BGM-71 TOW 反坦克导弹阵地；步兵可按 `T` 靠近友军载具协修，搭配 `F1/F2/F3` 战术指令与 `Tab / Enter` 友军接管。
- **硬核火控与写实毁伤**：全系 400–1600 m 炮镜弹道标尺、`R` 激光测距归零、白热/黑热热成像与实时 3D X-Ray 命中透视；25/30 mm 机炮 8–9 发断履、60 发弱点穿深击毁主坦；120/125 mm 高爆大范围清剿步兵并炸塌 2K 沙袋掩体；断履炸飞 10–14 节金属履带并触发 8°–9° 车身塌陷侧倾，弹药架殉爆触发 Jolt 物理抛塔。
- **三大长线剧情战役 & 12v12 自由会战**：中方《铁甲破晓》、美方《巷战突围》、俄方《暮色堡垒》820–920 m 长线推进，内置全屏战前序幕、中段补给与 60 条军用电台男声语音；自由会战支持 4v4 / 8v8 / 12v12 三路包抄分兵与多射线 AI 绕障脱困；另有综合靶场与 6 步战术实训。
- **原生双人联机（ENet UDP 24560）**：支持「1v1 合成营对抗」与「双人合作剧情战役」，同步位置、炮塔角度、开火弹道、X-Ray 命中与沙袋物理崩塌，局域网或 Tailscale / 蒲公英 组网直连。

---

## 快速开玩与好友联机

1. **下载运行**：在 [Release v3.0.0](https://github.com/yjq123-zyh/zero-fcs-pro/releases/tag/v3.0.0) 下载 `ZeroFCS_v3.0_Windows.zip`（295 MB），解压后双击 `零号火控.exe` 即可免安装启动（需 Windows 10/11 64 位与支持 Vulkan 的显卡）。
2. **好友联机**：
   - 同局域网：房主创建房间后告知好友本机局域网 IP（端口 `UDP 24560`）。
   - 异地跨网：双方安装 **Tailscale / ZeroTier / 蒲公英** 加入同一组网，客机填写房主虚拟 IP 直连。
3. **浏览器免下载试玩**：无法下载或使用非 Windows 设备时，可直接访问 [v2.5 WebGPU 在线版](https://yjq123-zyh.github.io/zero-fcs-pro/web/)。

---

## 常用键位

| 按键 | 功能 | 按键 | 功能 |
| :--- | :--- | :--- | :--- |
| `W / S / A / D` | 前进、倒车与转向 | `R` | 激光测距与自动装表归零 |
| `鼠标 / 左键` | 炮塔瞄准与开火（机炮/机枪可连射） | `B / N / Z` | 车长望远镜 / 白热黑热 / 稳定器 |
| `右键 / Shift` | 切换炮镜（步兵轻按切瞄 / 长按冲刺） | `1 / 2 / 3` | 穿甲弹 / 高爆弹 / 导弹（步兵武器） |
| `Q / 滚轮` | 炮镜 1× / 3× / 10× 变倍 | `Space` | 同轴机枪 |
| `E` | 上下车 / 接管 M2 .50 与 TOW 阵地 | `G / F / T` | 烟幕 / 灭火器 / 抢修与步兵协修 |
| `C / Ctrl` | 步兵一三人称切换 / 蹲伏 | `Tab / Enter` | 切换可控友军 / 战毁接管存活友军 |
| `F1 / F2 / F3` | 友军集结 / 压制 / 进攻指令 | `V / Home / H / Esc` | 自由视角 / 返回部署点 / 速查条 / 暂停 |

> 本仓库 `main` 分支托管 v3.0 官网页面、实机截图与保留的 `/web/` v2.5 WebGPU 在线试玩版；完整 Windows 免安装游戏包托管于 [GitHub Releases](https://github.com/yjq123-zyh/zero-fcs-pro/releases)。
