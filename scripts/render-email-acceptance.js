import { createRequire } from "module";
const require = createRequire(import.meta.url);

// Register Babel to handle JSX
require("@babel/register")({
  presets: ["@babel/preset-react"]
});

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import fs from "fs-extra";
import juice from "juice";
import SheHacksEmailAcceptance from "../src/components/SheHacksEmailAcceptance.js";

// Render JSX component to HTML
const html = renderToStaticMarkup(React.createElement(SheHacksEmailAcceptance));

const fullHtml = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>SheHacks Acceptance Email</title>
  </head>
  <body>
    ${html}
  </body>
</html>
`;

// Inline CSS for better email compatibility
const inlined = juice(fullHtml);

// Save file
fs.outputFileSync("dist/email-acceptance.html", inlined);

console.log("✔ Acceptance email generated → dist/email-acceptance.html");
