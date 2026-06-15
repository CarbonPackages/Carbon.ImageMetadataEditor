# Carbon.ImageMetadataEditor

Carbon.ImageMetadataEditor is a Neos package for editing image metadata directly in the Neos Inspector.

It provides a small editor for the most common metadata fields:

- Caption
- Copyright notice
- Alternate text

The editor loads the current metadata for the selected image and patches changes back through the package's HTTP endpoints.

## Development

Install dependencies:

```bash
pnpm install
```

Build the frontend plugin:

```bash
pnpm build
```

Run the TypeScript check:

```bash
pnpm lint
```
