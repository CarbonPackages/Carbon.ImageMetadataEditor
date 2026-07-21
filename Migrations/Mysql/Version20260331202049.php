<?php

declare(strict_types=1);

namespace Neos\Flow\Persistence\Doctrine\Migrations;

use Carbon\ImageMetadataEditor\AlternateText\AlternateTextImageTrait;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
use Neos\Media\Domain\Model\ImageInterface;

/**
 * Adds additional alternative text field to the {@see ImageInterface} via {@see AlternateTextImageTrait}
 */
final class Version20260331202049 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add column "alternatetext" to image assets';
    }

    public function up(Schema $schema): void
    {
        $this->abortIf(
            !$this->connection->getDatabasePlatform() instanceof \Doctrine\DBAL\Platforms\MariaDb1010Platform,
            "Migration can only be executed safely on '\Doctrine\DBAL\Platforms\MariaDb1010Platform'."
        );

        $this->addSql('ALTER TABLE neos_media_domain_model_image ADD alternatetext LONGTEXT NOT NULL');
        $this->addSql('ALTER TABLE neos_media_domain_model_imagevariant ADD alternatetext LONGTEXT NOT NULL');
        $this->addSql('ALTER TABLE neos_media_domain_model_thumbnail ADD alternatetext LONGTEXT NOT NULL');
    }

    public function down(Schema $schema): void
    {
        $this->abortIf(
            !$this->connection->getDatabasePlatform() instanceof \Doctrine\DBAL\Platforms\MariaDb1010Platform,
            "Migration can only be executed safely on '\Doctrine\DBAL\Platforms\MariaDb1010Platform'."
        );

        $this->addSql('ALTER TABLE neos_media_domain_model_thumbnail DROP alternatetext');
        $this->addSql('ALTER TABLE neos_media_domain_model_imagevariant DROP alternatetext');
        $this->addSql('ALTER TABLE neos_media_domain_model_image DROP alternatetext');
    }
}
