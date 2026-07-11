const React = window.React;
"use strict";
(() => {
  // src/components/CustomTemplate.tsx
  function CustomTemplate({ data, theme }) {
    const themeStyle = {
      "--cv-accent": theme.accentColor,
      "--cv-sidebar-bg": theme.sidebarBackground,
      "--cv-header-bg": theme.headerBackground
    };
    return /* @__PURE__ */ React.createElement("div", { style: themeStyle, className: "min-h-screen bg-gray-100 py-8 print:py-0" }, /* @__PURE__ */ React.createElement("article", { className: "mx-auto max-w-3xl bg-white p-8 shadow-lg print:max-w-none print:shadow-none" }, /* @__PURE__ */ React.createElement(
      "header",
      {
        className: "mb-6 border-b-4 pb-4",
        style: { borderColor: theme.accentColor, backgroundColor: theme.headerBackground }
      },
      /* @__PURE__ */ React.createElement("h1", { className: "text-3xl font-bold text-gray-900" }, data.fullName),
      data.jobTitle ? /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-lg text-gray-700" }, data.jobTitle) : null,
      /* @__PURE__ */ React.createElement("p", { className: "mt-2 text-sm text-gray-600" }, [data.contact.email, data.contact.phone, data.contact.address].filter(Boolean).join(" \xB7 "))
    ), data.profile ? /* @__PURE__ */ React.createElement("section", { className: "mb-6" }, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "mb-2 text-sm font-semibold uppercase tracking-wide",
        style: { color: theme.accentColor }
      },
      "Profile"
    ), /* @__PURE__ */ React.createElement("p", { className: "text-sm leading-relaxed text-gray-700" }, data.profile)) : null, data.experience.length > 0 ? /* @__PURE__ */ React.createElement("section", { className: "mb-6" }, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "mb-3 text-sm font-semibold uppercase tracking-wide",
        style: { color: theme.accentColor }
      },
      "Experience"
    ), /* @__PURE__ */ React.createElement("ul", { className: "space-y-4" }, data.experience.map((item, index) => /* @__PURE__ */ React.createElement("li", { key: `${item.company}-${item.title}-${item.startYear}-${index}` }, /* @__PURE__ */ React.createElement("div", { className: "flex flex-wrap items-baseline justify-between gap-2" }, /* @__PURE__ */ React.createElement("h3", { className: "font-semibold text-gray-900" }, item.title), /* @__PURE__ */ React.createElement("span", { className: "text-xs text-gray-500" }, item.startYear, " \u2013 ", item.endYear ?? "Present")), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-600" }, item.company, item.location ? ` \xB7 ${item.location}` : ""), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-sm text-gray-700" }, item.summary))))) : null, data.skills.length > 0 ? /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement(
      "h2",
      {
        className: "mb-2 text-sm font-semibold uppercase tracking-wide",
        style: { color: theme.accentColor }
      },
      "Skills"
    ), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-700" }, data.skills.map((skill) => skill.name).join(", "))) : null));
  }

  // src/index.tsx
  var TEMPLATE_ID = "custom-example";
  var register = window.templateRegister;
  register.register(TEMPLATE_ID, CustomTemplate);
  register.registerMeta(TEMPLATE_ID, {
    label: "Custom Example",
    navLabel: "Custom",
    tags: ["Custom"],
    defaults: {
      pageBackground: { type: "pattern", pattern: "light-gray-diagonal" },
      sidebarBackground: "#e8eef5",
      accentColor: "#1e40af",
      headerBackground: "#dbeafe"
    }
  });
})();
//# sourceMappingURL=custom-template.js.map
