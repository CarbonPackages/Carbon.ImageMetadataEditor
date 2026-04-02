import React from 'react';
import style from './style.module.css';
import {translate} from '@neos-project/neos-ui-i18n';
import {IImageMetadata} from "../../domain";
import {Button, Icon, TextInput} from '@neos-project/react-ui-components';
import classnames from 'classnames';

export function MetadataEditor(props: {imageMetadata?: IImageMetadata, patchImageMetadata: (IImageMetadata) => void, isLoading: boolean}) {
    const [imageMetadataPatch, setImageMetadataPatch] = React.useState(null);

    const isDirty = React.useMemo(() => imageMetadataPatch?.caption || imageMetadataPatch?.copyrightNotice || imageMetadataPatch?.alternateText, [imageMetadataPatch]);

    const apply = React.useCallback(() => {
        setImageMetadataPatch(null);
        props.patchImageMetadata(imageMetadataPatch);
    }, [imageMetadataPatch, props.patchImageMetadata])

    const discard = React.useCallback(() => {
        setImageMetadataPatch(null);
    }, [])

    return (
        <details className={style.details}>
            <summary>{translate('x:x:x', 'Image metadata')} {props.isLoading ? (<Icon className={style.spinner} icon="spinner" spin />) : ""}</summary>
            <dl className={style.infoView}>
                <dt className={style.propertyLabel}>{translate('x:x:x', 'Caption')}</dt>
                <dd className={style.propertyValue}>
                    <TextInput
                        disabled={props.isLoading}
                        className={classnames({[style.highlightInput]: !!imageMetadataPatch?.caption})}
                        value={imageMetadataPatch?.caption ?? props.imageMetadata?.caption ?? ''}
                        onChange={(caption) => setImageMetadataPatch((patch) => ({...patch, caption}))}
                        placeholder={translate('x:x:x', 'Enter image caption')}
                    />
                </dd>

                <dt className={style.propertyLabel}>{translate('x:x:x', 'Copyright notice')}</dt>
                <dd className={style.propertyValue}>
                    <TextInput
                        disabled={props.isLoading}
                        className={classnames({[style.highlightInput]: !!imageMetadataPatch?.copyrightNotice})}
                        value={imageMetadataPatch?.copyrightNotice ?? props.imageMetadata?.copyrightNotice ?? ''}
                        onChange={(copyrightNotice) => setImageMetadataPatch((patch) => ({...patch, copyrightNotice}))}
                        placeholder={translate('x:x:x', 'Enter image copyright')}
                    />
                </dd>

                <dt className={style.propertyLabel}>{translate('x:x:x', 'Alternate text')}</dt>
                <dd className={style.propertyValue}>
                    <TextInput
                        disabled={props.isLoading}
                        className={classnames({[style.highlightInput]: !!imageMetadataPatch?.alternateText})}
                        value={imageMetadataPatch?.alternateText ?? props.imageMetadata?.alternateText ?? ''}
                        onChange={(alternateText) => setImageMetadataPatch((patch) => ({...patch, alternateText}))}
                        placeholder={translate('x:x:x', 'Enter image alt')}
                    />
                </dd>
            </dl>

            <div className={style.actions}>
                <Button disabled={!isDirty || props.isLoading} className={style.discardButton} onClick={discard}>{translate('x:x:x', 'Discard')}</Button>
                <Button disabled={!isDirty || props.isLoading} className={style.applyButton} onClick={apply}>{translate('x:x:x', 'Apply')}</Button>
            </div>
        </details>
    );
}
