/* Loaded first by every roadmap page. Topic files and roadmap.js call these. */
window.PB = window.PB || { _topics: {}, _roadmap: null };
PB.topic = function (t) { PB._topics[t.id] = t; };
PB.roadmap = function (r) { PB._roadmap = r; };
