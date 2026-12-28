import showdown from 'showdown';

/**
 * Convert markdown to html.
 * @param {string} markdown Markdown text.
 * @param {object} [options] Options.
 * @param {boolean} [options.separateWithBR] True separate parapgraphs with breaks.
 * @returns {string} HTML text.
 */
export const markdownToHTML = (markdown, options = {}) => {
  const converter = new showdown.Converter();
  let html = converter.makeHtml(markdown) ?? '';

  if (options.separateWithBR) {
    html = html
      .replace(/<\/p>(\n)?<p>/g, '\n\n')
      .replace(/<(\/)?p>/g, '')
      .replace(/\n/g, '<br />');
  }

  return html;
};

/**
 * Decode HTML entities and strip HTML tags until none are left, so the result is safe as text and as HTML.
 * @param {string} input Text, may contain HTML and HTML entities.
 * @returns {string} Plain text.
 */
export const toPlainText = (input) => {
  if (typeof input !== 'string') {
    return '';
  }

  // Template content is inert, so no scripts or event handlers will run while parsing
  const template = document.createElement('template');

  let text = input;
  let previousText;
  do {
    previousText = text;
    template.innerHTML = previousText;
    text = template.content.textContent;
  } while (text !== previousText);

  return text;
};
