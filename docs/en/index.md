---
layout: home
hero:
  name: PDF Preview
  text: Discord Bot for Previewing PDFs
  tagline: Turn each page of a PDF into an image you can view right in your channel.
  image:
    src: /discord-pdf-preview.png
    alt: PDF Preview
  actions:
    - theme: brand
      text: Add Bot
      link: https://discord.com/oauth2/authorize?client_id=1103559284572291162
    - theme: alt
      text: How to use
      link: /en/guide/install
    - theme: alt
      text: GitHub
      link: https://github.com/fjktkm/discord-pdf-preview

features:
  - icon: 📘
    title: Preview a shared PDF
    details: Open the message menu to view the pages of a PDF that someone has already shared.
  - icon: 📁
    title: Upload with /pdf
    details: Attach a PDF to the command to share the file and its pages in the channel.
  - icon: 🔐
    title: View privately
    details: Choose a private preview to see the images without posting them in the channel.
---

## Frequently asked questions {#faq}

### Does the bot convert every PDF automatically?

Conversion starts only when you run a command. Use the **Apps** menu for a PDF already in the channel.

### What if conversion fails?

Check that the bot has permission to send messages and attach files in the channel.

### Does the bot keep my files?

The bot deletes temporary files as soon as processing is complete. See the [Privacy Policy](./privacy.md) for details.
