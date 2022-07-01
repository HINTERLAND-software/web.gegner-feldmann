module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy('src/assets')
  eleventyConfig.addLiquidFilter('upper', value => value.toUpperCase());
  eleventyConfig.addPassthroughCopy({ 'src/assets/favicon': '/' });
  return {
    passthroughFileCopy: true
  }
}