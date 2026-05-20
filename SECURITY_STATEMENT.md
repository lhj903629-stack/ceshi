# 链灵·唤醒 — 安全声明

## 🔐 安全原则

链灵·唤醒严格遵循以下安全原则：

### 1. 自托管（Self-Custodial）

- 钱包创建/导入完全在用户设备本地完成
- 私钥和助记词永不离开用户设备
- 交易签名在本地完成，不经过任何服务器
- 所有敏感数据存储在浏览器 LocalStorage 中（仅加密后的密钥）

### 2. 安全知识来源

链灵的所有安全建议均来自 imToken 官方 Security 材料：
- Security Handbook（wallet-security-handbook.md）
- SKILL.md（安全技能定义）
- 所有攻击案例和防御策略均引用自上述材料

### 3. 测试网限制

- 本项目所有交易操作均在 Sepolia 测试网上进行
- 不涉及任何真实资产
- 页面明确标注"演示项目，仅供测试网使用"

### 4. 不收集用户数据

- 不收集任何用户个人信息
- 不收集钱包地址或交易数据
- 不使用任何第三方分析工具
- 所有数据仅存储在用户本地浏览器中

## ⚠️ 重要提示

1. **本项目为演示项目**，仅供 imToken 10周年 AI共创活动展示使用
2. **请勿在此输入真实资产相关的助记词或私钥**
3. 本项目未经过专业安全审计，不应用于管理真实资产
4. 链灵的安全建议仅供参考，不构成投资或操作建议
5. 用户应对自己的链上操作承担全部责任

## 📋 Token Core 参考说明

本项目钱包操作的架构设计参考了 Token Core（https://github.com/consenlabs/token-core-monorepo）：
- 钱包创建流程参考 Token Core 的 keygen 模式
- 密钥加密存储参考 Token Core 的 keystore 管理
- 交易签名流程参考 Token Core 的 sign 模式
- 由于 Token Core 为 Rust 实现的 CLI 工具，本项目使用 ethers.js 在浏览器端实现了等效功能

## 📋 Token UI 参考说明

本项目 UI 组件遵循 Token UI（https://github.com/consenlabs/token-ui）的设计规范：
- 颜色系统参考 DESIGN.md 中的 Token Design System
- 组件风格（圆角、间距、排版）遵循 Token UI 规范
- 安全展示组件参考 Security Materials §3 中的 UI 规范

---

*Your Digital World, Under Your Control*
