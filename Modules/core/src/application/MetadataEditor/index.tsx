import React from 'react';
import style from './style.module.css';
import {translate} from '@neos-project/neos-ui-i18n';
import {IImageMetadata} from "../../domain";
import {Button, Icon, TextInput} from '@neos-project/react-ui-components';
import classnames from 'classnames';

export function MetadataEditor(props: {imageMetadata?: IImageMetadata, patchImageMetadata: (IImageMetadata) => void, isLoading: boolean}) {
    const [imageMetadataPatch, setImageMetadataPatch] = React.useState(null);

    const isDirty = React.useMemo(() => imageMetadataPatch?.caption || imageMetadataPatch?.copyrightNotice, [imageMetadataPatch]);

    const apply = React.useCallback(() => {
        setImageMetadataPatch(null);
        props.patchImageMetadata(imageMetadataPatch);
    }, [imageMetadataPatch, props.patchImageMetadata])

    const discard = React.useCallback(() => {
        setImageMetadataPatch(null);
    }, [])

    return (
        <details className={style.details}>
            <summary className={style.summary}>{translate('Carbon.ImageMetadataEditor:Main:imageMetadata', 'Image metadata')} {props.isLoading ? (<Icon className={style.spinner} icon="spinner" spin />) : ""}</summary>

            <div className={style.infoBox}>
                <Icon icon="lightbulb" padded="right"/>
                {translate('Carbon.ImageMetadataEditor:Main:globalMetadataInfo', 'The image metadata is global.')}
            </div>

            <dl className={style.metadataContainer}>
                <dt className={style.propertyLabel}>{translate('Carbon.ImageMetadataEditor:Main:caption', 'Caption')}</dt>
                <dd className={style.propertyValue}>
                    <TextInput
                        disabled={props.isLoading}
                        className={classnames({[style.highlightInput]: !!imageMetadataPatch?.caption})}
                        value={imageMetadataPatch?.caption ?? props.imageMetadata?.caption ?? ''}
                        onChange={(caption) => setImageMetadataPatch((patch) => ({...patch, caption}))}
                        placeholder={translate('Carbon.ImageMetadataEditor:Main:setCaption', 'Enter caption')}
                    />
                </dd>

                <dt className={style.propertyLabel}>{translate('Carbon.ImageMetadataEditor:Main:copyright', 'Copyright notice')}</dt>
                <dd className={style.propertyValue}>
                    <TextInput
                        disabled={props.isLoading}
                        className={classnames({[style.highlightInput]: !!imageMetadataPatch?.copyrightNotice})}
                        value={imageMetadataPatch?.copyrightNotice ?? props.imageMetadata?.copyrightNotice ?? ''}
                        onChange={(copyrightNotice) => setImageMetadataPatch((patch) => ({...patch, copyrightNotice}))}
                        placeholder={translate('Carbon.ImageMetadataEditor:Main:setCopyright', 'Enter copyright notice')}
                    />
                </dd>
            </dl>

            <div className={style.actions}>
                <Button disabled={!isDirty || props.isLoading} className={style.discardButton} onClick={discard}>{translate('Carbon.ImageMetadataEditor:Main:discard', 'Discard')}</Button>
                <Button disabled={!isDirty || props.isLoading} className={style.applyButton} onClick={apply}>{translate('Carbon.ImageMetadataEditor:Main:apply', 'Apply')}</Button>
            </div>
        </details>
    );
}
