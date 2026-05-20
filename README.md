# 链灵·唤醒 | ChainSpirit: Awakening

> 仪式感 AI 链上精灵唤醒与共生工具 — imToken 10周年 AI共创作品

## 🌟 作品名称

**中文名**：链灵·唤醒  
**英文名**：ChainSpirit: Awakening

## 📝 简介

链灵·唤醒是一款将区块链安全与情感仪式深度融合的创新工具。用户通过创建或导入钱包完成「契约仪式」，唤醒一只属于自己的链灵（ChainSpirit）。链灵会理解用户意图、进行深度安全检查（大量引用 imToken Security 材料中的真实攻击案例与防御策略）、生成交易，最后由用户自托管签名执行。链灵会根据用户的安全行为成长、获得灵纹、进化形态，产生强烈的情感连接与仪式感，完美体现「Your Digital World, Under Your Control」。

## 🎯 核心特色

1. **契约仪式**：创建/导入钱包的仪式感体验，密钥完全本地自托管
2. **链灵唤醒**：梦幻赛博玄幻风格的精灵唤醒动画
3. **自然语言对话**：与链灵聊天，理解意图并响应
4. **安全共鸣检查**：深度融入 imToken Security Handbook 的安全知识
5. **自托管签名**：所有交易签名在本地完成，密钥永不离开设备
6. **成长系统**：安全分数、灵纹解锁、5种形态进化
7. **共鸣记录**：记录每一次安全守护时刻

## 🛡️ 安全铁律

- ✅ 钱包创建/导入完全本地自托管（ethers.js，架构参考 Token Core）
- ✅ 链灵所有建议真实融入 Security 材料内容
- ✅ 所有交易演示使用 Sepolia 测试网
- ✅ 明确标注"演示项目，仅供测试网使用"

## 🏗️ 技术架构

```
Frontend:  Next.js 15 + React 19 + TypeScript + Tailwind CSS
Wallet:    ethers.js v6 (本地钱包操作，架构参考 Token Core)
UI:        自定义 Token UI 组件库（遵循 imToken Design System）
Animation: Framer Motion + Canvas Particle System
Storage:   LocalStorage (自托管数据)
Network:   Sepolia 测试网
```

## 📁 项目结构

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page (all phases)
│   ├── globals.css         # Global styles + animations
│   └── api/chat/route.ts   # Chat API endpoint
├── components/
│   ├── ParticleBackground.tsx  # Canvas particle system
│   ├── SpiritOrb.tsx           # Spirit visual + awakening animation
│   ├── RitualCeremony.tsx      # Wallet creation/import ceremony
│   ├── ChatInterface.tsx       # Natural language chat
│   ├── TransactionSign.tsx     # Transaction signing with security checks
│   ├── GrowthSystem.tsx        # Spirit growth & evolution
│   ├── ResonanceHistory.tsx    # Security guardian history
│   └── TokenUI/                # Token UI component library
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       ├── Modal.tsx
│       └── index.ts
├── lib/
│   ├── wallet.ts           # Wallet operations (ethers.js)
│   ├── spirit.ts           # Spirit growth system
│   ├── security.ts         # Security knowledge base
│   └── storage.ts          # Local storage utilities
└── types/
    └── index.ts            # TypeScript type definitions
```

## 🚀 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

## ☁️ Vercel 部署

1. 访问 [vercel.com](https://vercel.com) 并登录
2. 点击 "New Project"
3. 导入 GitHub 仓库
4. Framework Preset 选择 "Next.js"
5. 点击 "Deploy"
6. 等待部署完成，获取 URL

## 📹 演示视频脚本

见 `VIDEO_SCRIPT.md`

## 📋 提交材料

- 作品名称：链灵·唤醒 / ChainSpirit: Awakening
- 创作笔记：见 `CREATIVE_NOTES.md`
- 安全声明：见 `SECURITY_STATEMENT.md`

## ⚠️ 免责声明

本项目为 imToken 10周年 AI共创活动的演示项目，仅供 Sepolia 测试网使用。请勿在此输入真实资产相关的助记词或私钥。

---

*Your Digital World, Under Your Control*
