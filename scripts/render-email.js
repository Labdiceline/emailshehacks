import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import fs from "fs-extra";
import juice from "juice";
import SheHacksEmail from "../src/components/SheHacksEmail.js";

const html = renderToStaticMarkup(React.createElement(SheHacksEmail));

const fullHtml = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>She Hacks Email</title>
</head>
  <body>
    ${html}
  </body>
</html>
`;

const inlined = juice(fullHtml);

fs.outputFileSync("dist/email.html", inlined);

console.log("✔ Email generated → dist/email.html");
