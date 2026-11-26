/* dc-lite: renders the page's <template id="tpl"> with Preact.
   Supports {{path}} holes, <sc-for>, <sc-if>, on* events, ref and key. */
(function () {
  'use strict';
  var h = preact.h;

  function evalPath(p, scope) {
    p = p.trim();
    if (p === 'true') return true;
    if (p === 'false') return false;
    if (p === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(p)) return parseFloat(p);
    if (/^(['"]).*\1$/.test(p)) return p.slice(1, -1);
    return p.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
  }
  var WHOLE = /^\s*\{\{([^}]+)\}\}\s*$/;
  var ANY = /\{\{([^}]+)\}\}/g;
  function interp(str, scope) {
    var m = str.match(WHOLE);
    if (m) return evalPath(m[1], scope);
    if (str.indexOf('{{') < 0) return str;
    return str.replace(ANY, function (_, p) { var v = evalPath(p, scope); return v == null ? '' : String(v); });
  }
  function text(str, scope) {
    if (str.indexOf('{{') < 0) return str;
    return str.replace(ANY, function (_, p) { var v = evalPath(p, scope); return v == null ? '' : String(v); });
  }

  function children(node, scope) {
    var out = [];
    node.childNodes.forEach(function (c) {
      var v = build(c, scope);
      if (v == null || v === false) return;
      if (Array.isArray(v)) out.push.apply(out, v); else out.push(v);
    });
    return out;
  }

  function build(node, scope) {
    if (node.nodeType === 3) return text(node.nodeValue, scope);
    if (node.nodeType !== 1) return null;
    var tag = node.localName;
    if (tag === 'helmet') return null;
    if (tag === 'sc-for') {
      var list = interp(node.getAttribute('list') || '', scope) || [];
      var as = node.getAttribute('as') || 'item';
      var res = [];
      list.forEach(function (item, i) {
        var s = Object.create(scope); s[as] = item; s.$index = i;
        res.push.apply(res, children(node, s));
      });
      return res;
    }
    if (tag === 'sc-if') {
      return interp(node.getAttribute('value') || '', scope) ? children(node, scope) : null;
    }
    var props = {};
    var isField = tag === 'textarea' || (tag === 'input' && !/^(checkbox|radio|submit|button)$/i.test(node.getAttribute('type') || ''));
    for (var i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], name = a.name, raw = a.value;
      if (name.indexOf('hint-') === 0) continue;
      var val = interp(raw, scope);
      var ev = name.match(/^on([a-z]+)$/i);
      if (ev) {
        var evName = name.toLowerCase();
        var map = { onclick: 'onClick', onchange: isField ? 'onInput' : 'onChange', oninput: 'onInput', onmouseenter: 'onMouseEnter', onmouseleave: 'onMouseLeave', onfocus: 'onFocus', onblur: 'onBlur', onkeydown: 'onKeyDown', onkeyup: 'onKeyUp', onsubmit: 'onSubmit', onmousemove: 'onMouseMove' };
        if (typeof val === 'function') props[map[evName] || ('on' + evName.slice(2))] = val;
        continue;
      }
      if (name === 'ref') { if (typeof val === 'function') props.ref = val; continue; }
      if (name === 'key') { props.key = val; continue; }
      if (val === false || val == null) {
        if (name === 'value') props.value = '';
        continue;
      }
      if (val === true && (name === 'disabled' || name === 'checked' || name === 'selected' || name === 'required')) { props[name] = true; continue; }
      if (name === 'value' || name === 'checked') { props[name] = val; continue; }
      props[name] = typeof val === 'object' || typeof val === 'function' ? val : String(val);
    }
    var src = tag === 'template' ? node.content : node;
    return h.apply(null, [tag, props].concat(children(src, scope)));
  }

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch, cb) {
    var prev = this.state;
    var next = typeof patch === 'function' ? patch(prev, this.props) : patch;
    this.state = Object.assign({}, prev, next);
    var self = this;
    schedule(this, function () {
      if (self.componentDidUpdate) self.componentDidUpdate(self.props, prev);
      if (cb) cb();
    });
  };
  DCLogic.prototype.forceUpdate = function (cb) { schedule(this, cb); };
  window.DCLogic = DCLogic;

  var queued = null, after = [];
  function schedule(inst, cb) {
    if (cb) after.push(cb);
    if (queued) return;
    queued = Promise.resolve().then(function () {
      queued = null;
      paint(inst);
      var fns = after; after = [];
      fns.forEach(function (f) { f(); });
    });
  }

  var root, tplNodes;
  function paint(inst) {
    var scope = inst.renderVals() || {};
    var kids = [];
    tplNodes.forEach(function (n) { var v = build(n, scope); if (v == null) return; if (Array.isArray(v)) kids.push.apply(kids, v); else kids.push(v); });
    preact.render(h(preact.Fragment, null, kids), root);
  }

  function mount() {
    var tpl = document.getElementById('tpl');
    root = document.getElementById('app');
    if (!tpl || !root || typeof window.Component !== 'function') return;
    tplNodes = Array.prototype.slice.call(tpl.content.childNodes);
    var inst = new window.Component({});
    paint(inst);
    if (inst.componentDidMount) inst.componentDidMount();
  }
  // Page logic loads after this file, so mount once the whole document (and every deferred script) is ready.
  if (document.readyState === 'complete') mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
