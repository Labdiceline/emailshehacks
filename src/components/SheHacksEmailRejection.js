import React from "react";
import fs from "fs";

// Local images
const mainLogo = fs.readFileSync("src/assets/eventlogo.png", { encoding: "base64" });
const footerLogo = fs.readFileSync("src/assets/clublogo.png", { encoding: "base64" });

export default function SheHacksEmailRejection() {
  return React.createElement(
    "div",
    {
      style: {
        width: "100%",
        backgroundColor: "#050014",
        padding: "40px 0",
        fontFamily: "Courier New, monospace",
        color: "#b4ff39",
        textAlign: "center",
      },
    },
    React.createElement(
      "table",
      { width: "600", cellPadding: 0, cellSpacing: 0, align: "center", style: { margin: "0 auto" } },
      React.createElement(
        "tbody",
        null,
        // Main logo
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { paddingBottom: "30px" } },
            React.createElement("img", {
              src: `data:image/png;base64,${mainLogo}`,
              alt: "Main Logo",
              style: { width: "140px" },
            })
          )
        ),
        // Email greeting
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { paddingBottom: "20px", fontSize: "20px" } },
            "Hi,"
          )
        ),
        // Email content
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "10px" } },
            "Thank you so much for applying to ",
            React.createElement("span", { style: { color: "#ff4edb" } }, "SheHacks"),
            " and for sharing your interest and enthusiasm with us. We truly appreciate the effort and excitement you put into your application. While we ",
            React.createElement("span", { style: { color: "#ff4edb" } }, "won’t be able"),
            " to include you in this edition, we want you to know that this doesn’t take away from your potential."
          )
        ),
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "10px" } },
            "You’re always ",
            React.createElement("span", { style: { color: "#ff4edb" } }, "welcome"),
            " in the Shellmates and WTM communities, and we’d love to see you join our upcoming events!"
          )
        ),
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "30px" } },
            "Thank you again for your energy and curiosity. We wish you growth, confidence, and a beautiful learning journey ahead ",
            React.createElement(
              "span",
              { style: { color: "#ff4edb" } },
              "❤"
            )
          )
        ),
        // The SheHacks Team in pink
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "20px", color: "#ff4edb", paddingBottom: "20px" } },
            "The SheHacks Team"
          )
        ),
        // Footer logo
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            null,
            React.createElement("img", {
              src: `data:image/png;base64,${footerLogo}`,
              alt: "Footer Logo",
              style: { width: "200px", opacity: 0.9 },
            })
          )
        )
      )
    )
  );
}
