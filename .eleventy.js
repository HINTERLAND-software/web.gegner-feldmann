module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy('src/assets')
  eleventyConfig.addLiquidFilter("upper", value => value.toUpperCase());
  return {
    passthroughFileCopy: true
  }
}