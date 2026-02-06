// Oscar dominguez

module.exports = function(config) {
  config.set({
    frameworks: ['jasmine'],
    files: [
      'server/client/app.js',   
      'test/*.spec.js'
    ],
    browsers: ['Chrome'],
    reporters: ['progress', 'coverage'],
    coverageReporter: {
      type : 'html',
      dir : 'coverage/'
    }
  });
};
