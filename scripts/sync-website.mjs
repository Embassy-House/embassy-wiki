#!/usr/bin/env node

console.error(
  [
    "embassy-website is maintained separately from this wiki.",
    "Do not copy .quartz/public into ../embassy-website; that would overwrite the live landing page.",
    "Edit the sibling embassy-website repository directly.",
  ].join("\n"),
)
process.exit(1)
