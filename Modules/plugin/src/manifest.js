import {createInspectorEditor} from '@carbon/imagemetadataeditor-core';
import manifest from '@neos-project/neos-ui-extensibility';

manifest('@carbon/imagemetadataeditor-plugin', {}, (globalRegistry) => {
	const inspectorRegistry = globalRegistry.get('inspector');
	const editorsRegistry = inspectorRegistry.get('editors');

	editorsRegistry.set('Carbon.ImageMetadataEditor/Inspector/Editors/ImageMetadataEditor', {
		component: createInspectorEditor({
			ImageEditor: editorsRegistry.get('Neos.Neos/Inspector/Editors/ImageEditor').component
		})
	});
});
