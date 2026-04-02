const esbuild = require('esbuild');
const extensibilityMap = require("@neos-project/neos-ui-extensibility/extensibilityMap.json");
const isWatch = process.argv.includes('--watch');

/** @type {import("esbuild").BuildOptions} */
const options = {
    logLevel: "info",
    bundle: true,
    minify: !isWatch,
    sourcemap: "linked",
    legalComments: "linked",
    target: "es2020",
    entryPoints: {
        "Plugin": "./src/manifest.js",
    },
    outdir: "../../Resources/Public/JavaScript",
    alias: extensibilityMap,
    plugins: [
        {
            // HACK for https://github.com/evanw/esbuild/issues/3484
            name: 'prefix-local-css',
            setup(build) {
                const replace = 'cbime_';
                const search = 'style_';

                if (replace.length !== search.length) {
                    throw new Error(`"${replace}" and "${search}" should have the same length.`)
                }

                if (build.initialOptions.minify) {
                    build.initialOptions.minify = false;
                    // don't minify CSS class names but keep them in format of ".style_someButton" instead of ".a" when used like `import style from './style.module.css';`
                    build.initialOptions.minifyIdentifiers = false;
                    // this can be minified
                    build.initialOptions.minifySyntax = true;
                    build.initialOptions.minifyWhitespace = true;
                }

                build.initialOptions.write = false;
                build.onEnd(result => {
                    const nodeFs = require('node:fs');
                    const nodePath = require('path');

                    for (const outputFile of result.outputFiles) {
                        nodeFs.mkdirSync(nodePath.dirname(outputFile.path), {recursive: true});
                        nodeFs.writeFileSync(outputFile.path, outputFile.text.replaceAll(search, replace));
                    }
                })
            },
        }
    ]
}

if (isWatch) {
    esbuild.context(options).then((ctx) => ctx.watch())
} else {
    esbuild.build(options)
}
