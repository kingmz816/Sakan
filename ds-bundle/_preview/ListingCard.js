var __dsPreview = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // <define:import.meta.env>
  var init_define_import_meta_env = __esm({
    "<define:import.meta.env>"() {
    }
  });

  // ds-raw:__ds_raw__
  var require_ds_raw = __commonJS({
    "ds-raw:__ds_raw__"(exports, module) {
      init_define_import_meta_env();
      module.exports = window.Sakan;
    }
  });

  // shim:react-shim
  var require_react_shim = __commonJS({
    "shim:react-shim"(exports, module) {
      init_define_import_meta_env();
      var R = window.React;
      function np(p, k) {
        var o = {};
        for (var x in p) if (x !== "children") o[x] = p[x];
        if (k !== void 0) o.key = k;
        return o;
      }
      function jsx2(t, p, k) {
        var c = p && p.children;
        return c === void 0 ? R.createElement(t, np(p, k)) : R.createElement(t, np(p, k), c);
      }
      function jsxs(t, p, k) {
        return R.createElement.apply(R, [t, np(p, k)].concat(p.children));
      }
      module.exports = R;
      module.exports.jsx = jsx2;
      module.exports.jsxs = jsxs;
      module.exports.jsxDEV = function(t, p, k, s) {
        return (s ? jsxs : jsx2)(t, p, k);
      };
      module.exports.Fragment = R.Fragment;
    }
  });

  // .design-sync/previews/ListingCard.tsx
  var ListingCard_exports = {};
  __export(ListingCard_exports, {
    NoContactsYet: () => NoContactsYet,
    Unverified: () => Unverified,
    Verified: () => Verified
  });
  init_define_import_meta_env();

  // ds-shim:ds
  var ds_exports = {};
  __export(ds_exports, {
    default: () => ds_default
  });
  init_define_import_meta_env();
  __reExport(ds_exports, __toESM(require_ds_raw()));
  var g = window.Sakan;
  var ds_default = "default" in g ? g.default : g;

  // src/mockApi.js
  init_define_import_meta_env();
  var mockAreas = [
    { id: 1, name: "Juffair" },
    { id: 2, name: "Adliya" },
    { id: 3, name: "Manama" },
    { id: 4, name: "Saar" },
    { id: 5, name: "Seef" }
  ];
  var mockListings = [
    {
      id: 1,
      title: "Cozy 1BR near Juffair Avenue",
      area: mockAreas[0],
      price_bhd: "230.00",
      bedrooms: 1,
      bathrooms: 1,
      furnished_status: "furnished",
      latitude: 26.2103,
      longitude: 50.6058,
      verified: true,
      thumbnail: "https://picsum.photos/seed/flat1/600/400",
      contact_count: 6,
      description: "Bright 1-bedroom flat, 5 minutes' walk to Juffair Avenue. EWA included, building has a gym and covered parking.",
      photos: [
        { id: 1, image: "https://picsum.photos/seed/flat1a/800/600" },
        { id: 2, image: "https://picsum.photos/seed/flat1b/800/600" }
      ],
      reviews: [
        { id: 1, reviewer_name: "Amara", rating: 5, text: "Owner was responsive and the flat matched the photos exactly.", created_at: "2026-07-10" }
      ]
    },
    {
      id: 2,
      title: "Spacious 2BR family flat, Adliya",
      area: mockAreas[1],
      price_bhd: "310.00",
      bedrooms: 2,
      bathrooms: 2,
      furnished_status: "semi",
      latitude: 26.2141,
      longitude: 50.5891,
      verified: true,
      thumbnail: "https://picsum.photos/seed/flat2/600/400",
      contact_count: 9,
      description: "Quiet residential street near Block 338 cafes. Semi-furnished, good natural light, close to international schools.",
      photos: [{ id: 3, image: "https://picsum.photos/seed/flat2a/800/600" }],
      reviews: []
    },
    {
      id: 3,
      title: "Studio with EWA included, Manama",
      area: mockAreas[2],
      price_bhd: "140.00",
      bedrooms: 0,
      bathrooms: 1,
      furnished_status: "furnished",
      latitude: 26.2287,
      longitude: 50.5858,
      verified: false,
      thumbnail: "https://picsum.photos/seed/flat3/600/400",
      contact_count: 2,
      description: "Compact studio, walking distance to Bab Al Bahrain souk. Good for a single tenant on a budget.",
      photos: [{ id: 4, image: "https://picsum.photos/seed/flat3a/800/600" }],
      reviews: []
    },
    {
      id: 4,
      title: "3BR villa flat near Saar Mall",
      area: mockAreas[3],
      price_bhd: "380.00",
      bedrooms: 3,
      bathrooms: 2,
      furnished_status: "unfurnished",
      latitude: 26.0731,
      longitude: 50.4791,
      verified: true,
      thumbnail: "https://picsum.photos/seed/flat4/600/400",
      contact_count: 4,
      description: "Ground-floor unit with a small private garden, close to Saar Mall and Riffa Views golf course.",
      photos: [{ id: 5, image: "https://picsum.photos/seed/flat4a/800/600" }],
      reviews: [
        { id: 2, reviewer_name: "Faisal", rating: 4, text: "Great space for the price, a bit far from the highway exit.", created_at: "2026-07-08" }
      ]
    },
    {
      id: 5,
      title: "Modern 1BR, Seef district",
      area: mockAreas[4],
      price_bhd: "260.00",
      bedrooms: 1,
      bathrooms: 1,
      furnished_status: "furnished",
      latitude: 26.2391,
      longitude: 50.5339,
      verified: true,
      thumbnail: "https://picsum.photos/seed/flat5/600/400",
      contact_count: 11,
      description: "Newly renovated, close to Seef Mall and City Centre. High floor with sea view.",
      photos: [{ id: 6, image: "https://picsum.photos/seed/flat5a/800/600" }],
      reviews: []
    }
  ];
  var listingsState = JSON.parse(JSON.stringify(mockListings));

  // .design-sync/previews/ListingCard.tsx
  var import_jsx_runtime = __toESM(require_react_shim(), 1);
  var Verified = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { maxWidth: 320 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_exports.ListingCard, { listing: mockListings[0] }) });
  var Unverified = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { maxWidth: 320 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_exports.ListingCard, { listing: mockListings[2] }) });
  var NoContactsYet = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { maxWidth: 320 }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_exports.ListingCard, { listing: { ...mockListings[1], contact_count: 0 } }) });
  return __toCommonJS(ListingCard_exports);
})();
