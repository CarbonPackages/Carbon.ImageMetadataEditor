import {fetchWithErrorHandling} from '@neos-project/neos-ui-backend-connector';
import type {IImageMetadata} from "DistributionPackages/Carbon.ImageMetadataEditor/Modules/core/src/domain";

type PatchImageMetadataCommand = {
    id: string
    type?: string
    imageMetadataPatch: Partial<IImageMetadata>
};

type PatchImageMetadataCommandResultEnvelope =
    | {
          success: true;
      }
    | {
          error: {
              message: string;
          };
      };

export async function patchImageMetadata(
    command: PatchImageMetadataCommand
): Promise<PatchImageMetadataCommandResultEnvelope> {
    const uri = new URL('neos/carbon/image-metadata', this.location.origin);
    uri.searchParams.set('id', command.id);
    if (command.type) {
        uri.searchParams.set('type', command.type);
    }

    try {
        const response = await fetchWithErrorHandling.withCsrfToken(
            (csrfToken) => ({
                url: uri,
                method: 'PATCH',
                credentials: 'include',
                headers: {
                    'X-Flow-Csrftoken': csrfToken,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(command.imageMetadataPatch)
            })
        );
        return fetchWithErrorHandling.parseJson(response);
    } catch (error) {
        fetchWithErrorHandling.generalErrorHandler(error as any);
        throw error;
    }
}
