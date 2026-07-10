const React = window.React;

function jsx(type, props, key) {
  if (key !== undefined) {
    return React.createElement(type, { ...props, key });
  }
  return React.createElement(type, props);
}

module.exports = {
  jsx,
  jsxs: jsx,
  Fragment: React.Fragment,
};
