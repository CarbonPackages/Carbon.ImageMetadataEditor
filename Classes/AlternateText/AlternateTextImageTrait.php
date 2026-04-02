<?php

namespace Carbon\ImageMetadataEditor\AlternateText;

trait AlternateTextImageTrait
{
    public function getAlternateText(): string
    {
        return $this->alternateText;
    }

    public function setAlternateText(string $alternateText): void
    {
        $this->alternateText = $alternateText;
    }
}
