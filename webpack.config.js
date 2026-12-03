const path = require('path')
const webpack = require('webpack')
const BundleTracker = require('webpack-bundle-tracker')

/**
 * Entry point configuration.
 *
 * This is where you should configure your webpack entry points, for example, a different entry point per page.
 */

const ENTRIES = {
  Autocomplete: './src/Components/Autocomplete.js',
  TileRack: './src/Components/TileRack.js',
  ScrabbleGame: './src/Pages/ScrabbleGame.js',
  UpwordsGame: './src/Pages/UpwordsGame.js',
}

module.exports = function(env, argv) {
  /* Set config */
  const dev = argv.mode === 'development'
  const config = {
    mode: argv.mode === dev ? "development" : "production",
    context: __dirname,
    output: {
      filename: '[name]-[contenthash].js',
      chunkFilename: '[name]-[contenthash].js',
      path: path.resolve('./static/webpack_bundles/'),
      publicPath: '/static/webpack_bundles/',
    },
    entry: ENTRIES,
    optimization: {
      runtimeChunk: 'single',
    },
    module: {
      rules: [
        {
          test: /\.js$/,
          loader: 'babel-loader',
          options: {
            babelrc: false,
            cacheDirectory: true,
            presets: [
              [
                '@babel/preset-env',
                {
                  targets: '>0.2%, not dead, not op_mini all',  // Query of supported browsers
                  corejs: 3.39,
                  exclude: ['transform-typeof-symbol']
                }
              ],
              [
                '@babel/preset-react',
                { development: dev } // this lets us see line numbers and file sources
              ],
            ],
          }
        },
        {
          test: /\.js$/,
          exclude: /node_modules/,
          options: {
            entries: ENTRIES,
          },
          loader: 'django-react-loader',
        },
      ],
    },
    plugins: [
      new BundleTracker({path: __dirname, filename: './webpack-stats.json'}),
    ],
  }
  if (dev) {
    config.plugins.push(
      new webpack.NoEmitOnErrorsPlugin({})
    )
    config.optimization.emitOnErrors = true
    config.devServer = {
      client: {
        overlay: false        // Disables a full screen warning overlay
      },
      headers: {
        'Cross-Origin-Resource-Policy': 'cross-origin',
      },
    }
  }
  return config
}
