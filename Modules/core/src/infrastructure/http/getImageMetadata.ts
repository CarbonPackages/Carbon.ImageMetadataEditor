import {fetchWithErrorHandling} from '@neos-project/neos-ui-backend-connector';
import {IImageMetadata} from "../../domain";

type GetImageMetadataQuery = {
    id: string
    type?: string
};

type GetImageMetadataQueryResultEnvelope =
    | {
          success: IImageMetadata;
      }
    | {
          error: {
              message: string;
          };
      };

export async function getImageMetadata(
    query: GetImageMetadataQuery
): Promise<GetImageMetadataQueryResultEnvelope> {
    const uri = new URL('neos/carbon/image-metadata', this.location.origin);
    uri.searchParams.set('id', query.id);
    if (query.type) {
        uri.searchParams.set('type', query.type);
    }

    try {
        const response = await fetchWithErrorHandling.withCsrfToken(
            (csrfToken) => ({
                url: uri,
                method: 'GET',
                credentials: 'include',
                headers: {
                    'X-Flow-Csrftoken': csrfToken,
                    'Content-Type': 'application/json'
                }
            })
        );

        return fetchWithErrorHandling.parseJson(response);
    } catch (error) {
        fetchWithErrorHandling.generalErrorHandler(error as any);
        throw error;
    }
}
