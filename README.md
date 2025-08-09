# Puppeteer Multi-Device Launcher

A simple set of scripts to launch Chrome with DevTools open, emulating different device screen sizes.
Great for quickly testing your website on various devices without manually resizing or toggling device mode.

## Supported Devices
- iPhone 13 mini
- iPad mini Landscape
- iPad mini Portrait
- MacBook / Regular Laptop

## How to Use

1. Install dependencies

```bash
pnpm install
```

2. Run the script for the device you want, for example:

Open iPhone 13 mini
```bash
pnpm run open:iphone13mini
```

Open iPad mini Landscape
```bash
pnpm run open:ipad-mini-landscape
```

Open iPad mini Portrait

```bash
pnpm run open:ipad-mini-portrait
```

Open MacBook

```bash
pnpm run open:macbook
```