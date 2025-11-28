import React from "react";
import fs from "fs";

// Local images
const mainLogo = fs.readFileSync("src/assets/eventlogo.png", { encoding: "base64" });
const footerLogo = fs.readFileSync("src/assets/clublogo.png", { encoding: "base64" });

export default function SheHacksEmail() {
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
      {
        width: "600",
        cellPadding: 0,
        cellSpacing: 0,
        align: "center",
        style: { margin: "0 auto", textAlign: "center" },
      },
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
            "Hi there,"
          )
        ),
        // Email content paragraphs
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "10px" } },
            "Great news — ",
            React.createElement(
              "span",
              { style: { color: "#ff4edb", fontWeight: "bold" } },
              "registrations for SHE HACKS are officially open! 🎉"
            ),
            " This event is designed for ",
            React.createElement(
              "span",
              { style: { color: "#ff4edb" } },
              "women"
            ),
            " who want to discover cybersecurity in a simple and welcoming way, even with no prior experience."
          )
        ),
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "10px" } },
            "You’ll have access to online workshops before the event, then join on-site sessions during the big day to explore real concepts hands-on."
          )
        ),
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "10px" } },
            "And to top it all off, there’s a fun ",
            React.createElement("strong", null, "CTF competition"),
            " where teams of 5 women solve challenges and compete for prizes 👾."
          )
        ),
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "30px" } },
            "If you’re curious or excited to learn something new, we’d be happy to have you with us.",
            React.createElement("br"),
            React.createElement("strong", null, "Sign up now and join the experience!")
          )
        ),
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "20px", color: "#ff4edb", paddingBottom: "20px" } },
            "The She Hacks Team"
          )
        ),
        // Register button
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { paddingBottom: "20px" } },
            React.createElement(
              "a",
              {
                href: "#", // replace with your registration link
                style: {
                  display: "inline-block",
                  backgroundColor: "#ff4edb",
                  padding: "15px 40px",
                  borderRadius: "12px",
                  color: "#000",
                  fontSize: "20px",
                  fontWeight: "bold",
                  textDecoration: "none",
                  boxShadow: "0 0 20px #ff4edb",
                },
              },
              "Register now"
            )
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
