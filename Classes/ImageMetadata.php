<?php
declare(strict_types=1);

namespace Carbon\ImageMetadataEditor;

use Neos\Flow\Annotations as Flow;

#[Flow\Proxy(false)]
final readonly class ImageMetadata
{
    public function __construct(
        public ?string $caption,
        public ?string $copyrightNotice,
        public ?string $alternateText,
    ) {
    }

    /** @param array<int|string,mixed> $array */
    public static function fromArray(array $array): self
    {
        return new self(
            caption: $array['caption'] ?? null,
            copyrightNotice: $array['copyrightNotice'] ?? null,
            alternateText: $array['alternateText'] ?? null,
        );
    }
}
