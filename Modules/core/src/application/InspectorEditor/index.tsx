import React from 'react';
import {getImageMetadata, patchImageMetadata} from "../../infrastructure/http";
import {MetadataEditor} from "../MetadataEditor";
import type {IImageMetadata} from "DistributionPackages/Carbon.ImageMetadataEditor/Modules/core/src/domain";

type FlowImageObject = {
    __identity: string,
    __type: string
}

export const createInspectorEditor = (deps: {ImageEditor: React.Component}) => {
    const {ImageEditor} = deps;

    return function InspectorEditor(props: {value: FlowImageObject | null}) {
        const [isLoading, setIsLoading] = React.useState(true);
        const [imageMetadata, setImageMetadata] = React.useState();

        React.useEffect(() => {
            (async () => {
                if (!props.value) {
                    return;
                }
                setIsLoading(true);
                let metadataResponse = null;
                try {
                    metadataResponse = await getImageMetadata({
                        id: props.value.__identity,
                        type: props.value.__type,
                    });
                } finally {
                    setIsLoading(false);
                }
                if (metadataResponse && "success" in metadataResponse) {
                    setImageMetadata(metadataResponse.success);
                }
            })();
        }, [props.value]);

        const patchImageMetadataFn = React.useCallback(async (imageMetadataPatch: IImageMetadata) => {
            setIsLoading(true);
            // optimistic update
            setImageMetadata((imageMetadata) => ({...imageMetadata, ...imageMetadataPatch}));
            try {
                await patchImageMetadata({
                    id: props.value.__identity,
                    type: props.value.__type,
                    imageMetadataPatch,
                });
            } finally {
                setIsLoading(false);
            }
        }, []);

        return <>
            <ImageEditor {...props} />
            {props.value ? (
                <MetadataEditor imageMetadata={imageMetadata} patchImageMetadata={patchImageMetadataFn} isLoading={isLoading} />
            ) : ''}
        </>
    }
}
