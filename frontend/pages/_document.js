import Document, { Html, Head, NextScript, Main } from 'next/document';
import { ServerStyleSheet } from 'styled-components';

export default class MyDocument extends Document {
  static getInitialProps({ renderPage }) {
    const sheet = new ServerStyleSheet(); // Styled Component
    /*
     * renderPage() neemt een callback functie die onze App geeft, die properties heeft
     * sheet.collectStyles()
     *  Overloopt elk component dat gerendered moet worden naar de pagina
     *  en controleert of er styled components binnen deze components aanwezig zijn, haalt de css eruit en rendert die naar de server
     */
    const page = renderPage(
      (App) => (props) => sheet.collectStyles(<App {...props} />)
    );
    const styleTags = sheet.getStyleElement();
    // console.log(styleTags);
    return { ...page, styleTags }; // returning an object with the page and styletags inside and takes what the page initially gets and adds all the css
  }

  render() {
    return (
      <Html lang="en-US">
        <Head />
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
