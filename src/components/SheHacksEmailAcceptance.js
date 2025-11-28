import React from "react";
import fs from "fs";

// Local images
const mainLogo = fs.readFileSync("src/assets/eventlogo.png", { encoding: "base64" });
const footerLogo = fs.readFileSync("src/assets/clublogo.png", { encoding: "base64" });

export default function SheHacksEmailAcceptance() {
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
        // Greeting
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { paddingBottom: "20px", fontSize: "20px" } },
            "Hi,"
          )
        ),
        // Content
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "10px" } },
            "We’re thrilled to let you know that you’ve been selected to ",
            React.createElement("span", { style: { color: "#ff4edb" } }, "join SheHacks"),
            "! Your motivation really stood out, and we can’t wait to have you with us for this exciting experience."
          )
        ),
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "10px" } },
            "You’ll be joining a group of curious, driven girls who are ready to learn, explore, and have fun in the world of ",
            React.createElement("span", { style: { color: "#ff4edb" } }, "cybersecurity"),
            "."
          )
        ),
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "10px" } },
            "To get started and stay up to date with all announcements, schedules, materials, and discussions, please ",
            React.createElement("span", { style: { color: "#ff4edb" } }, "Discord link"),
            "."
          )
        ),
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "30px" } },
            "If you ever have questions or need support along the way, don’t hesitate to reach out. We're here for you."
          )
        ),
        React.createElement(
          "tr",
          null,
          React.createElement(
            "td",
            { style: { fontSize: "18px", lineHeight: "1.6", paddingBottom: "30px" } },
            "We’re so excited to meet you and share this journey together! 🎀 Welcome to SheHacks!!"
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
