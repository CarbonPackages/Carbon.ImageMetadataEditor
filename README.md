# Carbon.ImageMetadataEditor

Carbon.ImageMetadataEditor is a Neos package for editing image metadata directly in the Neos Inspector.

<img width="316" height="730" alt="image" src="https://github.com/user-attachments/assets/c22dab23-41d3-4dba-8faa-dd6d375be287" />

It provides a small editor for the most common metadata fields:

- Caption
- Copyright notice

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
