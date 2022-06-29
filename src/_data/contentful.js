const contentful = require("contentful");
const { BLOCKS, MARKS } = require('@contentful/rich-text-types');
const { documentToHtmlString } = require('@contentful/rich-text-html-renderer');

const client = contentful.createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN
});

const options = {
  renderNode: {
    [BLOCKS.EMBEDDED_ASSET]: (node, next) => {
      return `<img src="${node.data.target.fields.file.url}" alt="${node.data.target.fields.title}" />`;
    }
  }
}

module.exports = async function () {
  try {
    const { items } = await client.getEntries({ content_type: 'page', order: 'sys.createdAt' })

    const pages = items
      .map((page) => {
        page.fields.date = new Date(page.sys.updatedAt);
        page.fields.rendered = documentToHtmlString(page.fields.content, options);
        return page.fields;
      });
    console.log(pages)
    return pages
  } catch (error) {
    console.log(error);
  }
};