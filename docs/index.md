---
layout: page
navbar: false
---

<script setup>
if (typeof window !== 'undefined') {
  const language = navigator.language.split('-')[0] === 'ja' ? 'ja' : 'en'
  window.location.replace(`./${language}/${location.search}${location.hash}`)
}
</script>

[日本語](./ja/) · [English](./en/)
