const path = require('path')
const { AngularWebpackPlugin } = require('@ngtools/webpack')

// Same pipeline as Tabby's own plugins: Angular JIT build, UMD bundle,
// host-provided packages (Angular, ng-bootstrap, rxjs, tabby-*) left external.
module.exports = {
    target: 'node',
    mode: 'production',
    entry: './src/index.ts',
    context: __dirname,
    devtool: 'source-map',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'index.js',
        pathinfo: true,
        library: { type: 'umd' },
        globalObject: 'global',
    },
    optimization: {
        minimize: false,
    },
    resolve: {
        modules: ['.', 'src', 'node_modules'].map(x => path.join(__dirname, x)),
        extensions: ['.ts', '.js'],
    },
    module: {
        rules: [
            { test: /\.ts$/, use: '@ngtools/webpack' },
            // Angular templates: plain HTML, inlined as a string
            { test: /\.html$/, type: 'asset/source' },
            // Component styles: SCSS compiled to a CSS string
            {
                test: /\.scss$/,
                type: 'asset/source',
                use: [{ loader: 'sass-loader', options: { api: 'modern', sassOptions: { style: 'compressed' } } }],
            },
        ],
    },
    plugins: [
        new AngularWebpackPlugin({
            tsconfig: path.resolve(__dirname, 'tsconfig.json'),
            directTemplateLoading: false,
            jitMode: true,
        }),
    ],
    externals: [
        'fs',
        'net',
        /^@angular/,
        /^@ng-bootstrap/,
        /^rxjs/,
        /^tabby-/,
    ],
}
