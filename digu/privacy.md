---
layout: doc
title: Digu Privacy Policy
---

# Digu privacy policy

[中文](/digu/privacy-zh)

Digu is a voice keyboard that works with a speech service you choose. We don't run a speech server for it, and we don't receive your recordings, your text or your API key.

## What Digu sends, and to whom

When you dictate, Digu sends your recording to the speech service you connected, such as OpenAI, Gemini, Groq or your own server. If you filled them in, it also sends the words in your dictionary and, except with Gemini, your About You text, so names and terms come out right. Digu asks for your permission before it connects to a service. That service handles what it receives under its own privacy policy. For example, on Gemini's free tier, Google may use it to improve its products.

When you connect a service, Digu sends it one second of silence to check that it works.

## What stays on your device

- Your API key and server address are stored in the iOS keychain.
- Your dictionary, About You text and punctuation setting are stored in the keychain and sync through iCloud Keychain if you use it.
- What you type on the keyboard is not sent anywhere. The keyboard keeps the words you pick, to order suggestions.
- Your last few dictations are kept on your device so Digu can learn names from your corrections. Names it learns are added to your dictionary, where you can delete them. Digu stops using those dictations after 30 minutes and clears them the next time it checks.
- If the keyboard closes before a dictation is inserted, its text is kept so you can insert it within 10 minutes. After that, Digu clears it the next time the keyboard opens.
- Recordings are not saved.

## Full Access

iOS only lets a keyboard use the network when you turn on Allow Full Access. Digu uses it to reach your speech service and to send the anonymous counts described below. Typing works without it.

## Anonymous usage data

Digu counts a few things so we can tell whether it works: that the app was opened (at most once a day), which kind of speech service you connected, and whether a dictation worked or why it failed, such as a rejected key or no connection. Each count includes the app version and a random ID that isn't linked to you. We use [PostHog](https://posthog.com) to process them.

These counts never include your recordings, text, dictionary, API key or server address. As with any network request, PostHog can see your IP address when it receives them. We ask it not to look up your location from it.

You can turn this off with Share Anonymous Usage in the app. That also deletes the random ID from your device.

## What we don't do

Digu has no accounts, no ads, and doesn't track you across other apps or websites.

## Questions and updates

Contact [digu@liuhao.im](mailto:digu@liuhao.im). We post changes to this policy here.
