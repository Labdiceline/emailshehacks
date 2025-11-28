import SheHacksEmailRejection from "../src/components/SheHacksEmailRejection.js";
import { renderToStaticMarkup } from "react-dom/server";
import fs from "fs-extra";
import juice from "juice";

const html = renderToStaticMarkup(SheHacksEmailRejection());
const fullHtml = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>SheHacks Response</title>
</head>
<body>
${html}
</body>
</html>
`;

const inlined = juice(fullHtml);
fs.outputFileSync("dist/email-rejection.html", inlined);

console.log("✔ Rejection email generated → dist/email-rejection.html");
