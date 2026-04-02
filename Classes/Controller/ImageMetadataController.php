<?php

declare(strict_types=1);

namespace Carbon\ImageMetadataEditor\Controller;

use Carbon\ImageMetadataEditor\AlternateText\AlternateTextImageTrait;
use Carbon\ImageMetadataEditor\ImageMetadata;
use GuzzleHttp\Psr7\Response;
use Neos\Flow\Annotations as Flow;
use Neos\Flow\Mvc\Controller\ActionController;
use Neos\Flow\Persistence\Doctrine\PersistenceManager;
use Neos\Media\Domain\Model\Asset;
use Neos\Media\Domain\Model\Image;
use Neos\Media\Domain\Model\ImageInterface;
use Psr\Http\Message\ResponseInterface;

class ImageMetadataController extends ActionController
{
    #[Flow\Inject]
    protected PersistenceManager $persistenceManager;

    #[Flow\Route('neos/carbon/image-metadata', httpMethods: ['GET'])]
    public function getAction(): ResponseInterface
    {
        $image = $this->resolveImage(ImageIdAndType::fromArray($this->request->getArguments()));

        return new Response(
            headers: ['Content-Type' => 'application/json'],
            body: json_encode(
                [
                    'success' => new ImageMetadata(
                        caption: $image->getCaption(),
                        copyrightNotice: $image->getCopyrightNotice(),
                        alternateText: $image->getAlternateText(),
                    ),
                ],
                JSON_THROW_ON_ERROR
            )
        );
    }

    #[Flow\Route('neos/carbon/image-metadata', httpMethods: ['PATCH'])]
    public function patchAction(): ResponseInterface
    {
        $image = $this->resolveImage(ImageIdAndType::fromArray($this->request->getArguments()));

        $arrayBody = $this->request->getHttpRequest()->getParsedBody();
        if (!is_array($arrayBody)) {
            throw new \RuntimeException(sprintf('No metadata to patch, expected array: %s', json_encode($arrayBody)), 1774989942);
        }
        $patches = ImageMetadata::fromArray($arrayBody);

        if ($patches->caption !== null) {
            $image->setCaption($patches->caption);
        }

        if ($patches->copyrightNotice !== null) {
            $image->setCopyrightNotice($patches->copyrightNotice);
        }

        if ($patches->alternateText !== null) {
            $image->setAlternateText($patches->alternateText);
        }

        $this->persistenceManager->update($image);

        return new Response(
            headers: ['Content-Type' => 'application/json'],
            body: json_encode(
                [
                    'success' => true
                ],
                JSON_THROW_ON_ERROR
            )
        );
    }

    /**
     * @return ImageInterface&Asset&AlternateTextImageTrait
     */
    public function resolveImage(ImageIdAndType $imageIdAndType): ImageInterface&Asset
    {
        $image = $this->persistenceManager->getObjectByIdentifier($imageIdAndType->id, $imageIdAndType->type ?? Image::class);
        if (!($image instanceof ImageInterface && $image instanceof Asset)) {
            throw new \RuntimeException(sprintf('Expected id %s and type %s to resolve to an asset based image got %s', $imageIdAndType->id, $imageIdAndType->type, get_debug_type($image)), 1774989190);
        }

        if (!in_array(AlternateTextImageTrait::class, class_uses($image), true)) {
            throw new \RuntimeException(sprintf('Fatal: ImageInterface must be expected via AOP to include trait %s', AlternateTextImageTrait::class), 1774989360);
        }
        /** @var ImageInterface&Asset&AlternateTextImageTrait $image */
        return $image;
    }
}
