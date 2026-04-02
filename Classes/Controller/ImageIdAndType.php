<?php
declare(strict_types=1);

namespace Carbon\ImageMetadataEditor\Controller;

use Neos\Flow\Annotations as Flow;

#[Flow\Proxy(false)]
final readonly class ImageIdAndType
{
    public function __construct(
        public string $id,
        public ?string $type
    ) {
    }

    /** @param array<int|string,mixed> $array */
    public static function fromArray(array $array): self
    {
        return new self(
            id: $array['id'],
            type: $array['type'] ?? null,
        );
    }
}
