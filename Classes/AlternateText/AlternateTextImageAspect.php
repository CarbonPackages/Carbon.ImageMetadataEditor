<?php

declare(strict_types=1);

namespace Carbon\ImageMetadataEditor\AlternateText;

use Doctrine\ORM\Mapping as ORM;
use Neos\Flow\Annotations as Flow;

#[Flow\Aspect]
#[Flow\Introduce('within(Neos\Media\Domain\Model\ImageInterface)', traitName: AlternateTextImageTrait::class)]
class AlternateTextImageAspect
{
    /**
     * @var string
     * @ORM\Column(type="text")
     * @Flow\Introduce("within(Neos\Media\Domain\Model\ImageInterface)")
     */
    protected string $alternateText = '';
}
