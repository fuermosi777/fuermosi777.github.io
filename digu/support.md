---
layout: doc
title: Digu 使用帮助 / Digu Support
---

# Digu 使用帮助

[English](#en) · [返回 Digu](/digu/)

有问题请写信到 [digu@liuhao.im](mailto:digu@liuhao.im)。请不要把 API key 发给我们。

## 开始使用

1. 打开 Digu，在“连接语音服务”旁边点“设置”。
2. 选一个服务，贴上 API key，点“连接”。可以在这里申请：[OpenAI](https://platform.openai.com/api-keys)、[Gemini](https://aistudio.google.com/apikey)、[Groq](https://console.groq.com/keys)。
3. 允许使用麦克风。
4. 到 设置 → 通用 → 键盘 → 键盘 → 添加新键盘，选 Digu。再点一下 Digu，打开“允许完全访问”。
5. 在任何输入框里按住地球键，选 Digu。

## 怎么说话

点一下话筒开始，再点一下结束。录音时按住话筒可以取消。一次最长 2 分钟。

## 常见问题

### 为什么要“允许完全访问”？

iOS 规定，键盘要打开它才能联网。Digu 用它连接你的语音服务。不打开也能打字，只是不能语音输入。

### 提示“语音服务不认这个 API key”

检查 key 有没有复制完整、有没有被删掉，以及选的服务对不对。

### 提示用量超限

免费额度或余额用完了，到语音服务的网站上查看。

### 麦克风没有启动

可能有别的 App 正在用麦克风，比如正在通话。关掉后再试一次。也检查一下 设置 → App → Digu 里的麦克风权限。

### 人名或术语老是听错

把它们加进 Digu 里的“词典”。

### 怎么连自己的服务器？

服务选“自己的服务器”，填上地址。服务器要兼容 OpenAI 的 `audio/transcriptions` 接口。局域网里的服务器可以用 http，其他的请用 https。

### 密码框里为什么没有 Digu？

iOS 在密码框里只允许用系统键盘。

### 要花钱吗？

Digu 免费。语音服务可能会按用量向你收费，以它们的网站为准。

---

<h1 id="en">Digu Support</h1>

[Back to Digu](/digu/en/)

Questions? Write to [digu@liuhao.im](mailto:digu@liuhao.im). Please don't send us your API key.

## Get started

1. Open Digu and tap Set Up next to "Connect a speech service".
2. Choose a service, paste your API key and tap Connect. Get a key from [OpenAI](https://platform.openai.com/api-keys), [Gemini](https://aistudio.google.com/apikey) or [Groq](https://console.groq.com/keys).
3. Allow the microphone.
4. Go to Settings → General → Keyboard → Keyboards → Add New Keyboard and choose Digu. Then tap Digu and turn on Allow Full Access.
5. In any text field, hold the globe key and choose Digu.

## Dictate

Tap the microphone to start and tap again to finish. Hold it while recording to cancel. Each recording can be up to 2 minutes long.

## Common questions

### Why does Digu need Full Access?

iOS only lets a keyboard use the network when Full Access is on. Digu uses it to reach your speech service. You can type without it, but you can't dictate.

### "Your speech service rejected the API key"

Check that you copied the whole key, that it hasn't been deleted, and that you chose the right service.

### "Your speech service says you're over its limit"

Your free allowance or balance has run out. Check your account on the speech service's website.

### The microphone doesn't start

Another app may be using it, such as a phone call. Close that app and try again. Also check the microphone setting in Settings → Apps → Digu.

### Names or terms come out wrong

Add them to the Dictionary in Digu.

### How do I use my own server?

Choose "Your own server" and enter its address. It needs to work with OpenAI's `audio/transcriptions` endpoint. A server on your local network can use http. Others need https.

### Why isn't Digu available in password fields?

iOS only allows the system keyboard there.

### Does it cost anything?

Digu is free. Your speech service may charge you for what you use. See its website for prices.
