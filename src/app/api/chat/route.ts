// 链灵·唤醒 - Chat API Route
// Processes user messages and generates spirit responses with security insights

import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message, spiritForm, securityScore } = await request.json();

    // In a production version, this would call an LLM API
    // For the demo, we return structured responses based on keywords
    const response = generateSpiritResponse(message, spiritForm, securityScore);

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}

function generateSpiritResponse(message: string, spiritForm: string, securityScore: number) {
  const lowerMsg = message.toLowerCase();

  // Security-related queries
  if (lowerMsg.includes('安全') || lowerMsg.includes('风险') || lowerMsg.includes('钓鱼')) {
    return {
      content: `🛡️ 安全是我最重视的使命！让我为你分享一些重要的安全知识：\n\n1. **盲签防护**：永远不要在不了解交易内容的情况下签名。攻击者可能将恶意 approve 伪装成"验证"请求。\n\n2. **无限额授权**：当看到 uint256 max 的 approve 请求时，这是极其危险的信号！请修改为精确所需额度。\n\n3. **Permit 签名**：链下 Permit 签名不需要 Gas，但也意味着你可能在不知不觉中授权了代币转账。\n\n4. **地址验证**：转账前务必仔细核对完整地址，攻击者可能伪造首尾相同的地址。\n\n> 参考：imToken Security Handbook §2.1-2.5`,
      securityInsight: {
        riskLevel: 'safe',
        category: '安全知识',
        title: '安全意识检查',
        description: '用户主动询问安全知识',
        reference: 'Security Handbook',
        recommendation: '继续保持安全意识',
      },
    };
  }

  // Transaction-related queries
  if (lowerMsg.includes('转账') || lowerMsg.includes('发送') || lowerMsg.includes('交易')) {
    return {
      content: `⚡ 我可以帮你生成一笔测试网转账交易！\n\n在执行之前，让我先进行安全共鸣检查：\n\n✅ 网络验证：Sepolia 测试网\n✅ 交易类型：标准 ETH 转账\n✅ 合约交互：无\n\n请告诉我：\n1. 目标地址（以太坊地址）\n2. 转账金额（ETH）\n\n> ⚠️ 所有交易签名均在本地完成，密钥永不离开你的设备`,
    };
  }

  // Spirit-related queries
  if (lowerMsg.includes('链灵') || lowerMsg.includes('你') || lowerMsg.includes('进化')) {
    const formDescriptions: Record<string, string> = {
      seed: '我是灵种，刚刚被你唤醒。虽然力量还很微小，但我会随着你的安全行为不断成长！',
      sprout: '我是灵芽，灵光初现！我已经开始理解安全之道，能帮你识别一些常见的风险了。',
      crystal: '我是灵晶，安全意识已经觉醒！我能洞察隐藏的风险，守护你的链上安全。',
      phoenix: '我是灵凤！历经安全考验，我的守护之力已经非常强大了！',
      celestial: '我是天灵，安全之道的至高形态。万物守护，是我永恒的使命。',
    };

    return {
      content: `🔮 ${formDescriptions[spiritForm] || formDescriptions.seed}\n\n你的安全分数是 ${securityScore} 分。继续提升安全意识，我就能进化到更高形态！\n\n💡 小贴士：每次安全检查、学习安全知识、谨慎签名，都能帮助我成长。`,
    };
  }

  // Default response
  return {
    content: `✨ 我感受到了你的召唤！\n\n作为你的链上守护灵，我可以帮你：\n\n🛡️ **安全检查** — 询问"安全知识"了解链上安全\n⚡ **交易生成** — 告诉我"转账"来发起测试网交易\n🔮 **成长系统** — 询问"链灵"了解我的进化之路\n\n你的每一次安全行为，都会让我变得更强！`,
  };
}
