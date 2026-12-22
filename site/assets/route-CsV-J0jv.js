import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    a as r,
    s as i
} from "./createServerFn-1WoW48TW.js";
import {
    n as a
} from "./not-found-i5RsCZif.js";
import {
    c as o,
    l as s,
    r as c,
    t as l
} from "./link-7VJ9-hJf.js";
import {
    t as u
} from "./root-DLTE-HSj.js";
import {
    n as d
} from "./useNavigate-DZKTlhbu.js";
import {
    t as f
} from "./useRouter-BKyEUoUu.js";
import {
    t as p
} from "./useMatch-cay1MgwA.js";
import {
    t as m
} from "./useRouteContext-Dph7bum_.js";
var h = class {
        get to() {
            return this._to
        }
        get id() {
            return this._id
        }
        get path() {
            return this._path
        }
        get fullPath() {
            return this._fullPath
        }
        constructor(e) {
            if (this.init = e => {
                    this.originalIndex = e, this._branch = void 0;
                    let t = this.options,
                        n = !t?.path && !t?.id;
                    this.parentRoute = this.options.getParentRoute?.(), n ? this._path = u : this.parentRoute || r();
                    let i = n ? u : t?.path;
                    i && i !== `/` && (i = o(i));
                    let a = t?.id || i,
                        l = n ? u : c((this.parentRoute.id === `__root__` ? `` : this.parentRoute.id) + `/` + (a ?? ``));
                    i === `__root__` && (i = `/`);
                    let d = l === `__root__` ? `/` : i === void 0 ? this.parentRoute.fullPath : c(this.parentRoute.fullPath + `/` + i);
                    this._path = i, this._id = l, this._fullPath = d, this._to = s(d)
                }, this.addChildren = e => this._addFileChildren(e), this._addFileChildren = e => (Array.isArray(e) && (this.children = e), typeof e == `object` && e && (this.children = Object.values(e)), this), this._addFileTypes = () => this, this.updateLoader = e => (Object.assign(this.options, e), this), this.update = e => (Object.assign(this.options, e), this), this.lazy = e => (this.lazyFn = e, this), this.redirect = e => i({
                    from: this.fullPath,
                    ...e
                }), this.options = e || {}, this.isRoot = !e?.getParentRoute, e?.id && e?.path) throw Error(`Route cannot have both an 'id' and a 'path' option.`)
        }
    },
    g = class {
        constructor({
            id: e
        }) {
            this.notFound = e => a({
                routeId: this.id,
                ...e
            }), this.redirect = e => i({
                from: this.id,
                ...e
            }), this.id = e
        }
    },
    _ = class extends h {
        constructor(e) {
            super(e)
        }
    };

function v(e) {
    return p({
        from: e.from,
        strict: e.strict,
        structuralSharing: e.structuralSharing,
        select: t => e.select ? e.select(t.loaderData) : t.loaderData
    })
}

function y(e) {
    let {
        select: t,
        ...n
    } = e;
    return p({
        ...n,
        select: e => t ? t(e.loaderDeps) : e.loaderDeps
    })
}

function b(e) {
    return p({
        from: e.from,
        shouldThrow: e.shouldThrow,
        structuralSharing: e.structuralSharing,
        strict: e.strict,
        select: t => {
            let n = e.strict === !1 ? t.params : t._strictParams;
            return e.select ? e.select(n) : n
        }
    })
}

function x(e) {
    return p({
        from: e.from,
        strict: e.strict,
        shouldThrow: e.shouldThrow,
        structuralSharing: e.structuralSharing,
        select: t => e.select ? e.select(t.search) : t.search
    })
}
var S = e(t(), 1),
    C = n();

function w(e) {
    return new T({
        id: e
    })
}
var T = class extends g {
        constructor({
            id: e
        }) {
            super({
                id: e
            }), this.useMatch = e => p({
                ...e,
                from: this.id
            }), this.useRouteContext = e => m({
                ...e,
                from: this.id
            }), this.useSearch = e => x({
                ...e,
                from: this.id
            }), this.useParams = e => b({
                ...e,
                from: this.id
            }), this.useLoaderDeps = e => y({
                ...e,
                from: this.id,
                strict: !1
            }), this.useLoaderData = e => v({
                ...e,
                from: this.id,
                strict: !1
            }), this.useNavigate = () => d({
                from: f().routesById[this.id].fullPath
            }), this.notFound = e => a({
                routeId: this.id,
                ...e
            }), this.Link = S.forwardRef((e, t) => {
                let n = f().routesById[this.id].fullPath;
                return (0, C.jsx)(l, {
                    ref: t,
                    from: n,
                    ...e
                })
            })
        }
    },
    E = class extends h {
        constructor(e) {
            super(e), this.useMatch = e => p({
                ...e,
                from: this.id
            }), this.useRouteContext = e => m({
                ...e,
                from: this.id
            }), this.useSearch = e => x({
                ...e,
                from: this.id
            }), this.useParams = e => b({
                ...e,
                from: this.id
            }), this.useLoaderDeps = e => y({
                ...e,
                from: this.id
            }), this.useLoaderData = e => v({
                ...e,
                from: this.id
            }), this.useNavigate = () => d({
                from: this.fullPath
            }), this.Link = S.forwardRef((e, t) => (0, C.jsx)(l, {
                ref: t,
                from: this.fullPath,
                ...e
            }))
        }
    };

function D(e) {
    return new E(e)
}

function O() {
    return e => A(e)
}
var k = class extends _ {
    constructor(e) {
        super(e), this.useMatch = e => p({
            ...e,
            from: this.id
        }), this.useRouteContext = e => m({
            ...e,
            from: this.id
        }), this.useSearch = e => x({
            ...e,
            from: this.id
        }), this.useParams = e => b({
            ...e,
            from: this.id
        }), this.useLoaderDeps = e => y({
            ...e,
            from: this.id
        }), this.useLoaderData = e => v({
            ...e,
            from: this.id
        }), this.useNavigate = () => d({
            from: this.fullPath
        }), this.Link = S.forwardRef((e, t) => (0, C.jsx)(l, {
            ref: t,
            from: this.fullPath,
            ...e
        }))
    }
};

function A(e) {
    return new k(e)
}
export {
    D as n, w as r, O as t
};