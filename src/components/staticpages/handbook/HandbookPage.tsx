import React from "react";

const HandbookPage: React.FC = () => {
  return React.createElement(
    "div",
    {
      id: "canvas",
      className: "relative m-0 h-screen w-full overflow-hidden bg-[#fcfcfc] p-0",
    },
    React.createElement("div", {
      className: "zoom-icon zoom-icon-in absolute right-[10px] top-[10px] z-[1000] h-[22px] w-[22px] cursor-pointer text-[#555]",
      "aria-hidden": true,
    },
      React.createElement(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 2,
          strokeLinecap: "round",
          className: "h-full w-full",
        },
        React.createElement("circle", { cx: 10, cy: 10, r: 6 }),
        React.createElement("path", { d: "m14.5 14.5 6 6M10 7v6m-3-3h6" })
      )
    ),
    React.createElement(
      "div",
      { className: "magazine-viewport" },
      React.createElement(
        "div",
        {
          className:
            "container absolute left-1/2 top-1/2 m-auto h-[600px] w-[922px]",
        },
        React.createElement(
          "div",
          {
            className:
              "magazine relative left-[-461px] top-[-300px] h-[600px] w-[922px]",
          },
          React.createElement("div", {
            className:
              "next-button absolute right-[-22px] top-0 h-[600px] w-[22px] rounded-r-[15px]",
            ignore: "1",
          }),
          React.createElement("div", {
            className:
              "previous-button absolute left-[-22px] top-0 h-[600px] w-[22px] rounded-l-[15px]",
            ignore: "1",
          })
        )
      )
    )
  );
};

export default HandbookPage;