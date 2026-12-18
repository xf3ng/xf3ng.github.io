---
title: 排版样例：代码、表格、批注
date: 2026-12-15
description: 把常用的 Markdown 元素都过一遍，确认它们在这个主题里的样子。写正式文章前可以删掉这篇。
tags: [meta, markdown]
---

这篇用来检查样式。下面用一个虚构的 802.1X 排障场景当素材。

## 现象

部分 Windows 11 终端连办公 Wi-Fi 时反复弹出认证失败，有线网络正常。NPS 日志里能看到请求，但被拒绝了。

### 先看 NPS 事件

```powershell
Get-WinEvent -LogName Security -MaxEvents 50 |
  Where-Object { $_.Id -in 6272, 6273 } |
  Select-Object TimeCreated, Id,
    @{n='User';   e={ $_.Properties[1].Value }},
    @{n='Reason'; e={ $_.Properties[22].Value }} |
  Format-Table -AutoSize
```

事件 `6273` 表示拒绝，`Reason Code` 决定下一步往哪查。

## 常见原因对照

| Reason Code | 含义 | 先查什么 |
|---|---|---|
| 16 | 凭据不匹配 | 账户是否锁定、密码是否过期 |
| 22 | EAP 类型不匹配 | 客户端配置文件与网络策略的 EAP 方法 |
| 48 | 未匹配任何网络策略 | 策略条件里的组、NAS 端口类型 |
| 265 | 证书链不受信任 | 客户端是否信任签发 NPS 证书的 CA |

## 证书链验证

在出问题的终端上导出服务器证书后检查：

```bash
openssl verify -CAfile corp-root-ca.pem -untrusted corp-issuing-ca.pem nps-server.pem
```

> 批注：这一步最常见的坑是 Intune 只推了根 CA、没推中间 CA。客户端日志里报的是“服务器证书不受信任”，看起来像根证书的问题，其实缺的是中间那一环。

## 小结

1. 先用事件 ID 区分是“没到 NPS”还是“到了被拒”
2. 再用 Reason Code 定位到具体环节
3. 证书相关问题，把整条链在客户端上验一遍

行内代码像这样：`certutil -verify -urlfetch nps.cer`。**加粗**用于关键结论，*斜体*尽量少用。

---

文末分隔线之后可以放参考链接，例如 [Microsoft Learn: NPS 事件](https://learn.microsoft.com/)。
